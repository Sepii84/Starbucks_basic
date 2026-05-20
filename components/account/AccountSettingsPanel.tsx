"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import type { PublicUser } from "@/lib/types";

type AccountSettingsPanelProps = {
  user: PublicUser;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(value));
}

export default function AccountSettingsPanel({ user }: AccountSettingsPanelProps) {
  const router = useRouter();
  const [name, setName] = useState(user.name);
  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  function updatePasswordField(name: string, value: string) {
    setPasswords((current) => ({ ...current, [name]: value }));
  }

  async function handleProfileSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSavingProfile(true);
    setProfileMessage("");
    setProfileError("");

    try {
      const response = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const data = await response.json();

      if (!response.ok) {
        setProfileError(data.details?.[0]?.message || data.error || "Unable to update profile.");
        return;
      }

      setName(data.user.name);
      setProfileMessage("Profile updated.");
      window.dispatchEvent(new Event("auth-changed"));
      router.refresh();
    } catch {
      setProfileError("Unable to reach the server. Please try again.");
    } finally {
      setIsSavingProfile(false);
    }
  }

  async function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSavingPassword(true);
    setPasswordMessage("");
    setPasswordError("");

    try {
      const response = await fetch("/api/account/password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(passwords),
      });
      const data = await response.json();

      if (!response.ok) {
        setPasswordError(data.details?.[0]?.message || data.error || "Unable to update password.");
        return;
      }

      setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setPasswordMessage(data.message || "Password updated.");
    } catch {
      setPasswordError("Unable to reach the server. Please try again.");
    } finally {
      setIsSavingPassword(false);
    }
  }

  return (
    <section className="card account-settings-panel">
      <div style={{ borderBottom: "1px solid var(--sb-gray-dark)", paddingBottom: "1rem" }}>
        <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "0.35rem" }}>
          Account Settings
        </h3>
        <p style={{ color: "#666", fontSize: "0.95rem" }}>
          Manage your BASIC demo profile and password.
        </p>
      </div>

      <div className="account-details-grid">
        <div>
          <span className="account-detail-label">Name</span>
          <strong>{name}</strong>
        </div>
        <div>
          <span className="account-detail-label">Email</span>
          <strong>{user.email}</strong>
        </div>
        <div>
          <span className="account-detail-label">Role</span>
          <strong>{user.role}</strong>
        </div>
        <div>
          <span className="account-detail-label">Created</span>
          <strong>{formatDate(user.createdAt)}</strong>
        </div>
      </div>

      <form onSubmit={handleProfileSubmit} className="stack">
        <h4 style={{ fontSize: "1rem", fontWeight: "800" }}>Profile Information</h4>
        <Input
          label="Display name"
          id="account-name"
          name="name"
          value={name}
          onChange={(event: ChangeEvent<HTMLInputElement>) => setName(event.target.value)}
          required
        />
        <div className="input-field">
          <label htmlFor="account-email">Email address</label>
          <input id="account-email" value={user.email} readOnly />
          <p style={{ color: "#666", fontSize: "0.85rem" }}>
            Email changes are read-only in this BASIC version to avoid unsafe identity changes.
          </p>
        </div>
        {profileError ? <p style={{ color: "#b00020", fontWeight: 600 }}>{profileError}</p> : null}
        {profileMessage ? <p style={{ color: "var(--sb-green)", fontWeight: 600 }}>{profileMessage}</p> : null}
        <Button
          variant="primary"
          type="submit"
          disabled={isSavingProfile}
          className="mobile-full"
          style={{ alignSelf: "flex-start" }}
        >
          {isSavingProfile ? "Saving..." : "Save Profile"}
        </Button>
      </form>

      <form onSubmit={handlePasswordSubmit} className="stack">
        <h4 style={{ fontSize: "1rem", fontWeight: "800" }}>Change Password</h4>
        <Input
          label="Current password"
          id="current-password"
          type="password"
          value={passwords.currentPassword}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            updatePasswordField("currentPassword", event.target.value)
          }
          required
        />
        <Input
          label="New password"
          id="new-password"
          type="password"
          value={passwords.newPassword}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            updatePasswordField("newPassword", event.target.value)
          }
          minLength={8}
          required
        />
        <Input
          label="Confirm new password"
          id="confirm-password"
          type="password"
          value={passwords.confirmPassword}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            updatePasswordField("confirmPassword", event.target.value)
          }
          minLength={8}
          required
        />
        {passwordError ? <p style={{ color: "#b00020", fontWeight: 600 }}>{passwordError}</p> : null}
        {passwordMessage ? <p style={{ color: "var(--sb-green)", fontWeight: 600 }}>{passwordMessage}</p> : null}
        <Button
          variant="secondary"
          type="submit"
          disabled={isSavingPassword}
          className="mobile-full"
          style={{ alignSelf: "flex-start" }}
        >
          {isSavingPassword ? "Updating..." : "Update Password"}
        </Button>
      </form>
    </section>
  );
}
