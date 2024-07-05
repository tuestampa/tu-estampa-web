import SectionTitle from "../../components/ui/section-title";
import AddressesForm from "./addresses-form";

const AddressesCreate = () => {
  return (
    <div>
      <SectionTitle>Añadir Direccion</SectionTitle>
      <div className="mx-auto">
        <AddressesForm />
      </div>
    </div>
  );
};

export default AddressesCreate;
