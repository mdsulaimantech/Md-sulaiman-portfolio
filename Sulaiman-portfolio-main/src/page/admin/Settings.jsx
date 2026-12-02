import SettingsSection from "../../components/admin/settings/SettingsSection";
import ProfileSettingsForm from "../../components/admin/settings/ProfileSettingsForm";
import SocialSettingsForm from "../../components/admin/settings/SocialSettingsForm";
import ContactSettingsForm from "../../components/admin/settings/ContactSettingsForm";
import AppearanceSettingsForm from "../../components/admin/settings/AppearanceSettingsForm";
import SeoSettingsForm from "../../components/admin/settings/SeoSettingsForm";
import AccountSettingsForm from "../../components/admin/settings/AccountSettingsForm";
import SessionSecurityPanel from "../../components/admin/settings/SessionSecurityPanel";

const Settings = () => {
  return (
    <section className="page-bg min-h-screen p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold main-text">
            Settings
          </h1>

          <p className="muted-text mt-2">
            Manage your portfolio profile, links, contact details, appearance, SEO and account.
          </p>
        </div>

        <p className="mb-6 rounded-lg border theme-border surface-bg p-4 muted-text">
          Settings are not loaded because the backend is not connected. Saving is not available yet.
        </p>

        <div className="space-y-8">
          <SettingsSection
            title="Profile Settings"
            description="Your name, title, introduction and availability."
          >
            <ProfileSettingsForm />
          </SettingsSection>

          <SettingsSection
            title="Social Links"
            description="Links to your public profiles. All fields are optional."
          >
            <SocialSettingsForm />
          </SettingsSection>

          <SettingsSection
            title="Contact Settings"
            description="How visitors can reach you and how you get notified."
          >
            <ContactSettingsForm />
          </SettingsSection>

          <SettingsSection
            title="Appearance Settings"
            description="Default theme, brand colors and animation preference for visitors."
          >
            <AppearanceSettingsForm />
          </SettingsSection>

          <SettingsSection
            title="SEO Settings"
            description="How your website appears in search results and when shared."
          >
            <SeoSettingsForm />
          </SettingsSection>

          <SettingsSection
            title="Account & Security"
            description="Change your admin email and password, and manage your session."
          >
            <AccountSettingsForm />

            <div className="border-t theme-border mt-8 pt-8">
              <h3 className="text-lg font-semibold main-text mb-4">Session</h3>
              <SessionSecurityPanel />
            </div>
          </SettingsSection>
        </div>

      </div>
    </section>
  );
};

export default Settings;