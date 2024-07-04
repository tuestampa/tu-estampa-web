import SectionTitle from "../../components/ui/section-title";
import AddressesForm from "./addresses-form";

const AddressesCreate = () => {
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <SectionTitle>Añadir Direccion</SectionTitle>
      <div className="max-w-4xl mx-auto">
        <AddressesForm />
      </div>
    </div>
  );
};

export default AddressesCreate;
