// ONDA 2 — Hooks do ciclo pedagógico institucional (educador, direção escolar e estudante).
//
// Consome exclusivamente as RPCs SECURITY DEFINER:
//   • get_school_pedagogical_overview(_school_id?)
//   • prepare_class_encounter(...)
//   • transition_class_encounter_status(...)
//   • get_my_active_class_encounters()
//   • complete_class_encounter_practice(...)
//
// Protege contra troca de tenant/escola e respostas atrasadas fora de ordem via
// sequência monotônica de requisições (requestIdRef) e validação de organization_id.

import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
    parseSchoolPedagogicalOverview,
    parseStudentActiveEncounters,
    type ClassEncounterStatus,
    type PedagogicalActivityType,
    type PedagogicalPracticeKey,
    type SchoolPedagogicalOverview,
    type StudentActiveClassEncounter,
} from "@/lib/pedagogical-cycle";

export interface UseSchoolPedagogicalOverviewResult {
    overview: SchoolPedagogicalOverview | null;
    isLoading: boolean;
    isError: boolean;
    error: Error | null;
    refetch: () => void;
    prepareEncounter: (input: {
        classId: string;
        practiceKey: PedagogicalPracticeKey;
        title?: string;
        objective?: string;
        durationMinutes?: number;
    }) => Promise<void>;
    transitionStatus: (input: {
        encounterId: string;
        nextStatus: Exclude<ClassEncounterStatus, "draft">;
    }) => Promise<void>;
    isMutating: boolean;
    mutationError: Error | null;
}

export function useSchoolPedagogicalOverview(
    userId: string | null,
    organizationId: string | null | undefined,
    schoolId: string | null = null,
    enabled = true,
): UseSchoolPedagogicalOverviewResult {
    const [overview, setOverview] = useState<SchoolPedagogicalOverview | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<Error | null>(null);
    const [isMutating, setIsMutating] = useState<boolean>(false);
    const [mutationError, setMutationError] = useState<Error | null>(null);
    const mountedRef = useRef(true);
    const requestIdRef = useRef(0);

    useEffect(() => {
        mountedRef.current = true;
        return () => {
            mountedRef.current = false;
            requestIdRef.current += 1;
        };
    }, []);

    const fetchOverview = useCallback(async () => {
        const reqId = ++requestIdRef.current;

        if (!userId || !enabled) {
            setOverview(null);
            setIsLoading(false);
            setError(null);
            return;
        }

        setIsLoading(true);
        setError(null);
        try {
            const { data, error: rpcError } = await supabase.rpc(
                "get_school_pedagogical_overview",
                schoolId ? { _school_id: schoolId } : {},
            );
            if (!mountedRef.current || reqId !== requestIdRef.current) return;
            if (rpcError) {
                throw new Error(rpcError.message);
            }
            const parsed = parseSchoolPedagogicalOverview(data);
            if (
                organizationId &&
                parsed.organization_id &&
                parsed.organization_id !== organizationId
            ) {
                throw new Error("A resposta recebida pertence a outra organização.");
            }
            if (schoolId && parsed.school_id && parsed.school_id !== schoolId) {
                throw new Error("A resposta recebida pertence a outra escola.");
            }
            setOverview(parsed);
        } catch (caught) {
            if (!mountedRef.current || reqId !== requestIdRef.current) return;
            setOverview(null);
            setError(
                caught instanceof Error
                    ? caught
                    : new Error("Falha ao carregar visão pedagógica."),
            );
        } finally {
            if (mountedRef.current && reqId === requestIdRef.current) {
                setIsLoading(false);
            }
        }
    }, [userId, organizationId, schoolId, enabled]);

    useEffect(() => {
        setOverview(null);
        setMutationError(null);
        void fetchOverview();
    }, [fetchOverview]);

    const prepareEncounter = useCallback(
        async (input: {
            classId: string;
            practiceKey: PedagogicalPracticeKey;
            title?: string;
            objective?: string;
            durationMinutes?: number;
        }) => {
            setIsMutating(true);
            setMutationError(null);
            try {
                const { error: rpcError } = await supabase.rpc("prepare_class_encounter", {
                    _class_id: input.classId,
                    _practice_key: input.practiceKey,
                    _title: input.title,
                    _objective: input.objective,
                    _duration_minutes: input.durationMinutes ?? 15,
                });
                if (rpcError) {
                    throw new Error(rpcError.message);
                }
                await fetchOverview();
            } catch (caught) {
                const err =
                    caught instanceof Error
                        ? caught
                        : new Error("Falha ao preparar encontro pedagógico.");
                if (mountedRef.current) setMutationError(err);
                throw err;
            } finally {
                if (mountedRef.current) setIsMutating(false);
            }
        },
        [fetchOverview],
    );

    const transitionStatus = useCallback(
        async (input: {
            encounterId: string;
            nextStatus: Exclude<ClassEncounterStatus, "draft">;
        }) => {
            setIsMutating(true);
            setMutationError(null);
            try {
                const { error: rpcError } = await supabase.rpc(
                    "transition_class_encounter_status",
                    {
                        _encounter_id: input.encounterId,
                        _next_status: input.nextStatus,
                    },
                );
                if (rpcError) {
                    throw new Error(rpcError.message);
                }
                await fetchOverview();
            } catch (caught) {
                const err =
                    caught instanceof Error
                        ? caught
                        : new Error("Falha ao atualizar estado do encontro.");
                if (mountedRef.current) setMutationError(err);
                throw err;
            } finally {
                if (mountedRef.current) setIsMutating(false);
            }
        },
        [fetchOverview],
    );

    return {
        overview,
        isLoading,
        isError: Boolean(error),
        error,
        refetch: () => void fetchOverview(),
        prepareEncounter,
        transitionStatus,
        isMutating,
        mutationError,
    };
}

export interface UseStudentClassEncountersResult {
    encounters: StudentActiveClassEncounter[];
    isLoading: boolean;
    isError: boolean;
    refetch: () => void;
    completeEncounterPractice: (input: {
        encounterId: string;
        activityType?: PedagogicalActivityType;
        moduleId?: string;
    }) => Promise<{ completed: boolean; alreadyCompleted: boolean } | null>;
}

export function useStudentClassEncounters(
    userId: string | null = "session",
    enabled = true,
): UseStudentClassEncountersResult {
    const [encounters, setEncounters] = useState<StudentActiveClassEncounter[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isError, setIsError] = useState<boolean>(false);
    const mountedRef = useRef(true);
    const requestIdRef = useRef(0);

    useEffect(() => {
        mountedRef.current = true;
        return () => {
            mountedRef.current = false;
            requestIdRef.current += 1;
        };
    }, []);

    const fetchEncounters = useCallback(async () => {
        const reqId = ++requestIdRef.current;

        if (!enabled || !userId) {
            setEncounters([]);
            setIsLoading(false);
            setIsError(false);
            return;
        }
        setIsLoading(true);
        setIsError(false);
        try {
            const { data, error } = await supabase.rpc("get_my_active_class_encounters");
            if (!mountedRef.current || reqId !== requestIdRef.current) return;
            if (error) {
                setEncounters([]);
                setIsError(true);
                return;
            }
            setEncounters(parseStudentActiveEncounters(data));
        } catch {
            if (mountedRef.current && reqId === requestIdRef.current) {
                setEncounters([]);
                setIsError(true);
            }
        } finally {
            if (mountedRef.current && reqId === requestIdRef.current) {
                setIsLoading(false);
            }
        }
    }, [userId, enabled]);

    useEffect(() => {
        setEncounters([]);
        void fetchEncounters();
    }, [fetchEncounters]);

    const completeEncounterPractice = useCallback(
        async (input: {
            encounterId: string;
            activityType?: PedagogicalActivityType;
            moduleId?: string;
        }): Promise<{ completed: boolean; alreadyCompleted: boolean } | null> => {
            const { data, error } = await supabase.rpc("complete_class_encounter_practice", {
                _encounter_id: input.encounterId,
                _activity_type: input.activityType,
                _module_id: input.moduleId,
            });
            if (error) {
                throw new Error(error.message);
            }
            await fetchEncounters();
            const obj = (data ?? {}) as Record<string, unknown>;
            return {
                completed: Boolean(obj.completed ?? true),
                alreadyCompleted: Boolean(obj.already_completed),
            };
        },
        [fetchEncounters],
    );

    return {
        encounters,
        isLoading,
        isError,
        refetch: () => void fetchEncounters(),
        completeEncounterPractice,
    };
}
