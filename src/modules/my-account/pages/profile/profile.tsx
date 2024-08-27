import SectionTitle from "../../components/ui/section-title";
import ProfileDataForm from "./profile-data-form";
import ProfilePasswordForm from "./profile-password-form";

const Profile = () => {
  return (
    <div>
      <SectionTitle className="text-lg sm:text-xl md:text-2xl">
        Perfil
      </SectionTitle>
      <ProfileDataForm />
      <SectionTitle className="mt-6 text-lg sm:text-xl md:text-2xl">
        Cambiar contraseña
      </SectionTitle>
      <ProfilePasswordForm />
    </div>
  );
};

export default Profile;
