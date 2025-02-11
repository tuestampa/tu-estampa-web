import AuthTitle from "./auth-title";

interface AuthTitleSectionProps {
  title: string;
}

const AuthTitleSection = ({ title }: AuthTitleSectionProps) => {
  return (
    <div className="mb-6 justify-center text-center">
      <AuthTitle>{title}</AuthTitle>
    </div>
  );
};

export default AuthTitleSection;
