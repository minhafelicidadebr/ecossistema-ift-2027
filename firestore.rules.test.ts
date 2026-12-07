import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const RULES_PATH = path.resolve(process.cwd(), "firestore.rules");
const BLUEPRINT_PATH = path.resolve(process.cwd(), "firebase-blueprint.json");

describe("Hardened Firestore Security Rules & Blueprint Contract (3-App Ecosystem)", () => {
  const rules = fs.readFileSync(RULES_PATH, "utf8");
  const blueprint = JSON.parse(fs.readFileSync(BLUEPRINT_PATH, "utf8")) as {
    entities: Record<string, { required?: string[]; properties: Record<string, unknown> }>;
    firestore: Record<string, { schema: { $ref: string }; description: string }>;
  };

  it("uses rules_version = '2' and begins with default-deny catch-all safety net", () => {
    expect(rules).toContain("rules_version = '2';");
    expect(rules).toMatch(/match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/);
  });

  it("protects every single collection declared in firebase-blueprint.json", () => {
    const requiredSegments = [
      "match /admins/{adminUid}",
      "match /users/{userId}",
      "match /private/{docId}",
      "match /preferences/{prefId}",
      "match /permaAssessments/{assessmentId}",
      "match /axisProgress/{axisId}",
      "match /labProgress/{docId}",
      "match /youthActivities/{activityDocId}",
      "match /habitJournal/{entryId}",
      "match /nr1Workspaces/{workspaceId}",
      "match /organizations/{orgId}",
      "match /members/{memberUid}",
      "match /nr1SurveyResponses/{responseId}",
      "match /permaLeads/{leadId}",
      "match /saasQuotes/{quoteId}",
    ];

    expect(Object.keys(blueprint.firestore).length).toBe(requiredSegments.length);
    for (const seg of requiredSegments) {
      expect(rules).toContain(seg);
    }
  });

  it("blocks Dirty Dozen #1, #2, #3: self-privilege escalation, shadow fields, and role mutation", () => {
    expect(rules).toContain("isOwner(userId) && incoming().role == 'student'");
    expect(rules).toContain("incoming().role == existing().role");
    expect(rules).toContain("allow create, update, delete: if false;");
    expect(rules).toContain("data.keys().hasOnly([");
    expect(rules).toContain("affectedKeys().hasOnly([");
  });

  it("blocks Dirty Dozen #4 & #5: cross-user PII leaks and unverified email spoofing", () => {
    expect(rules).toContain("request.auth.token.email_verified == true");
    expect(rules).not.toMatch(/allow read:\s*if isSignedIn\(\)/);
    expect(rules).not.toMatch(/allow list:\s*if isSignedIn\(\)/);
  });

  it("blocks Dirty Dozen #6, #7, #8: timestamp tampering and terminal state bypass", () => {
    expect(rules).toContain("incoming().createdAt == request.time");
    expect(rules).toContain("incoming().updatedAt == request.time");
    expect(rules).toContain("incoming().createdAt == existing().createdAt");
    expect(rules).toContain("existing().status != 'archived'");
    expect(rules).toContain("existing().status != 'concluido'");
    expect(rules).toContain("existing().status != 'revoked'");
  });

  it("blocks Dirty Dozen #9, #10, #11, #12: ID poisoning, payload overflow, NR-1 PII, and blanket list scraping", () => {
    expect(rules).toContain("id.matches('^[a-zA-Z0-9_\\\\-]+$')");
    expect(rules).toContain("id.size() <= 128");
    expect(rules).toContain("isBoundedString(data.content, 0, 1200)");
    expect(rules).toContain("data.keys().hasOnly(['cycleId', 'unitLabel', 'avgScore', 'scores', 'submittedAt'])");
    expect(rules).toContain("resource.data.ownerUid == request.auth.uid");
    expect(rules).toContain("resource.data.uid == request.auth.uid");
  });
});
