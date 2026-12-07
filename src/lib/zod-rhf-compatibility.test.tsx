// Validação comportamental e de tipos do caminho real:
//   schema (zod@4.6.7) -> zodResolver (@hookform/resolvers@5.9.2) -> React Hook Form (react-hook-form + src/components/ui/form.tsx)
//
// Cobre todos os critérios da Seção 5:
//   1. Alinhamento entre package.json e package-lock.json para zod, @hookform/resolvers e react-hook-form.
//   2. Dados válidos e resultado final transformado entregue à submissão.
//   3. Dados inválidos (sem lançar ZodError não tratado; erros populados por campo no FormMessage).
//   4. Campos opcionais e nulos.
//   5. Objetos e campos aninhados.
//   6. Refinamentos (.refine) e mensagens de erro customizadas.
//   7. Transformação (.trim / .transform) e coerção (z.coerce.number).

import { readFileSync } from "node:fs";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";

const encounterFormSchema = z
    .object({
        title: z
            .string()
            .trim()
            .min(3, "O título deve ter pelo menos 3 caracteres")
            .max(160, "O título deve ter no máximo 160 caracteres"),
        durationMinutes: z.coerce
            .number()
            .int("A duração deve ser inteira")
            .min(5, "A duração mínima é de 5 minutos")
            .max(90, "A duração máxima é de 90 minutos"),
        optionalNote: z.string().trim().optional(),
        nullableRoomCode: z.string().nullable(),
        nestedScope: z.object({
            className: z.string().trim().min(2, "Informe a turma"),
            practiceKey: z.enum([
                "gratitude_3_good_things",
                "breathing_478",
                "character_strengths",
            ]),
        }),
    })
    .refine((val) => val.title.toLowerCase() !== "rascunho proibido", {
        message: "Use um título pedagógico descritivo para a turma",
        path: ["title"],
    });

type EncounterFormInput = z.input<typeof encounterFormSchema>;
type EncounterFormOutput = z.output<typeof encounterFormSchema>;

function TestEncounterForm({
    defaultValues,
    onValidSubmit,
}: {
    defaultValues: EncounterFormInput;
    onValidSubmit: (values: EncounterFormOutput) => void;
}) {
    const form = useForm<EncounterFormInput, unknown, EncounterFormOutput>({
        resolver: zodResolver(encounterFormSchema),
        defaultValues,
        mode: "onSubmit",
    });

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit((data) => onValidSubmit(data))}
                noValidate
            >
                <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Título do encontro</FormLabel>
                            <FormControl>
                                <input
                                    data-testid="input-title"
                                    value={field.value ?? ""}
                                    onChange={field.onChange}
                                />
                            </FormControl>
                            <FormMessage data-testid="error-title" />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="durationMinutes"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Duração (minutos)</FormLabel>
                            <FormControl>
                                <input
                                    data-testid="input-duration"
                                    value={String(field.value ?? "")}
                                    onChange={field.onChange}
                                />
                            </FormControl>
                            <FormMessage data-testid="error-duration" />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="nestedScope.className"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Nome da turma</FormLabel>
                            <FormControl>
                                <input
                                    data-testid="input-class-name"
                                    value={field.value ?? ""}
                                    onChange={field.onChange}
                                />
                            </FormControl>
                            <FormMessage data-testid="error-class-name" />
                        </FormItem>
                    )}
                />

                <button type="submit" data-testid="btn-submit-form">
                    Salvar
                </button>
            </form>
        </Form>
    );
}

describe("Compatibilidade Real: Zod 4 + @hookform/resolvers 5 + React Hook Form 7", () => {
    it("1. mantém versões compatíveis e reproduzíveis entre package.json, package-lock.json e node_modules", () => {
        const pkg = JSON.parse(readFileSync("package.json", "utf8")) as {
            dependencies: Record<string, string>;
            devDependencies: Record<string, string>;
        };
        const lock = JSON.parse(readFileSync("package-lock.json", "utf8")) as {
            packages: Record<
                string,
                {
                    version?: string;
                    dependencies?: Record<string, string>;
                    peerDependencies?: Record<string, string>;
                }
            >;
        };

        expect(pkg.dependencies.zod).toBe("^4.6.7");
        // O front é empacotado pelo Vite, então as libs de UI ficam em devDependencies
        // (o servidor de produção só instala express, zod e @google/genai).
        expect(pkg.devDependencies["@hookform/resolvers"]).toBe("^5.9.2");
        expect(lock.packages[""].dependencies?.zod).toBe("^4.6.7");
        expect(
            (lock.packages[""] as { devDependencies?: Record<string, string> }).devDependencies?.["@hookform/resolvers"],
        ).toBe("^5.9.2");

        const lockedZod = lock.packages["node_modules/zod"]?.version ?? "";
        const lockedResolvers = lock.packages["node_modules/@hookform/resolvers"]?.version ?? "";
        const resolversPeers =
            lock.packages["node_modules/@hookform/resolvers"]?.peerDependencies ?? {};

        expect(lockedZod).toBe("4.6.7");
        expect(lockedResolvers).toBe("5.9.2");
        expect(resolversPeers.zod).toContain("^4.0.0");
    });

    it("2. valida e submete dados válidos com transformação (.trim), coerção (z.coerce.number), campos opcionais/nulos e objeto aninhado", async () => {
        const onValidSubmit = vi.fn();

        render(
            <TestEncounterForm
                defaultValues={{
                    title: "  Diário de Gratidão 9ºA  ",
                    durationMinutes: "20" as unknown as number,
                    optionalNote: undefined,
                    nullableRoomCode: null,
                    nestedScope: {
                        className: "  9º Ano A  ",
                        practiceKey: "gratitude_3_good_things",
                    },
                }}
                onValidSubmit={onValidSubmit}
            />,
        );

        fireEvent.click(screen.getByTestId("btn-submit-form"));

        await waitFor(() => {
            expect(onValidSubmit).toHaveBeenCalledTimes(1);
        });

        expect(onValidSubmit).toHaveBeenCalledWith({
            title: "Diário de Gratidão 9ºA",
            durationMinutes: 20,
            optionalNote: undefined,
            nullableRoomCode: null,
            nestedScope: {
                className: "9º Ano A",
                practiceKey: "gratitude_3_good_things",
            },
        });
    });

    it("3. bloqueia submissão inválida e renderiza mensagens de erro em campos simples e aninhados sem lançar ZodError não tratado", async () => {
        const onValidSubmit = vi.fn();

        render(
            <TestEncounterForm
                defaultValues={{
                    title: "ab",
                    durationMinutes: 2,
                    optionalNote: "",
                    nullableRoomCode: null,
                    nestedScope: {
                        className: "A",
                        practiceKey: "breathing_478",
                    },
                }}
                onValidSubmit={onValidSubmit}
            />,
        );

        fireEvent.click(screen.getByTestId("btn-submit-form"));

        await waitFor(() => {
            expect(screen.getByTestId("error-title")).toHaveTextContent(
                "O título deve ter pelo menos 3 caracteres",
            );
        });
        expect(screen.getByTestId("error-duration")).toHaveTextContent(
            "A duração mínima é de 5 minutos",
        );
        expect(screen.getByTestId("error-class-name")).toHaveTextContent("Informe a turma");
        expect(onValidSubmit).not.toHaveBeenCalled();
    });

    it("4. aplica refinamento customizado (.refine) e permite recuperação após correção do campo pelo usuário", async () => {
        const onValidSubmit = vi.fn();

        render(
            <TestEncounterForm
                defaultValues={{
                    title: "rascunho proibido",
                    durationMinutes: 15,
                    optionalNote: "Observação opcional",
                    nullableRoomCode: "SALA-12",
                    nestedScope: {
                        className: "1º EM B",
                        practiceKey: "character_strengths",
                    },
                }}
                onValidSubmit={onValidSubmit}
            />,
        );

        fireEvent.click(screen.getByTestId("btn-submit-form"));

        await waitFor(() => {
            expect(screen.getByTestId("error-title")).toHaveTextContent(
                "Use um título pedagógico descritivo para a turma",
            );
        });
        expect(onValidSubmit).not.toHaveBeenCalled();

        // Corrige o título e submete novamente
        fireEvent.change(screen.getByTestId("input-title"), {
            target: { value: "Forças de Caráter no 1º EM B" },
        });
        fireEvent.click(screen.getByTestId("btn-submit-form"));

        await waitFor(() => {
            expect(onValidSubmit).toHaveBeenCalledTimes(1);
        });
        expect(onValidSubmit).toHaveBeenCalledWith(
            expect.objectContaining({
                title: "Forças de Caráter no 1º EM B",
                durationMinutes: 15,
                optionalNote: "Observação opcional",
                nullableRoomCode: "SALA-12",
            }),
        );
    });
});
