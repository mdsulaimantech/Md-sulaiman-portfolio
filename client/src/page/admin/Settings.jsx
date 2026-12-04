import { useCallback, useEffect, useState } from "react";
import settingsService from "../../services/settingsService";
import SettingsSection from "../../components/admin/settings/SettingsSection";
import ProfileSettingsForm from "../../components/admin/settings/ProfileSettingsForm";
import SocialSettingsForm from "../../components/admin/settings/SocialSettingsForm";
import ContactSettingsForm from "../../components/admin/settings/ContactSettingsForm";
import AppearanceSettingsForm from "../../components/admin/settings/AppearanceSettingsForm";
import SeoSettingsForm from "../../components/admin/settings/SeoSettingsForm";
import AccountSettingsForm from "../../components/admin/settings/AccountSettingsForm";
import SessionSecurityPanel from "../../components/admin/settings/SessionSecurityPanel";

const Settings = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const loadSettings = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const result = await settingsService().getAdminSettings();

      setData(result);
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  return (
    <section className="page-bg min-h-screen p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold main-text">Settings</h1>

          <p className="muted-text mt-2">
            Manage your portfolio profile, links, contact details, appearance,
            SEO and account.
          </p>
        </div>

        {isLoading && (
          <p className="muted-text text-center py-10">Loading settings...</p>
        )}

        {!isLoading && errorMessage && (
          <div
            role="alert"
            className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-400"
          >
            <p>{errorMessage}</p>

            <button
              type="button"
              onClick={loadSettings}
              className="px-4 py-2 rounded-lg border border-red-500/60 hover:bg-red-600 hover:text-white transition"
            >
              Try again
            </button>
          </div>
        )}

        {data && (
          <div className="space-y-8">
            <SettingsSection
              title="Profile Settings"
              description="Your name, title, introduction and availability."
            >
              <ProfileSettingsForm initialValues={data.settings.profile} />
            </SettingsSection>

            <SettingsSection
              title="Social Links"
              description="Links to your public profiles. All fields are optional."
            >
              <SocialSettingsForm initialValues={data.settings.social} />
            </SettingsSection>

            <SettingsSection
              title="Contact Settings"
              description="How visitors can reach you and how you get notified."
            >
              <ContactSettingsForm initialValues={data.settings.contact} />
            </SettingsSection>

            <SettingsSection
              title="Appearance Settings"
              description="Default theme, brand colors and animation preference for visitors."
            >
              <AppearanceSettingsForm
                initialValues={data.settings.appearance}
              />
            </SettingsSection>

            <SettingsSection
              title="SEO Settings"
              description="How your website appears in search results and when shared."
            >
              <SeoSettingsForm initialValues={data.settings.seo} />
            </SettingsSection>

            <SettingsSection
              title="Account & Security"
              description="Change your admin email and password, and manage your session."
            >
              <AccountSettingsForm initialEmail={data.account?.email} />

              <div className="border-t theme-border mt-8 pt-8">
                <h3 className="text-lg font-semibold main-text mb-4">
                  Session
                </h3>
                <SessionSecurityPanel />
              </div>
            </SettingsSection>
          </div>
        )}
      </div>
    </section>
  );
};

export default Settings;
