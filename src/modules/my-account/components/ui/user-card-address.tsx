import { IoLocationOutline } from "react-icons/io5";
import { IoCloseCircleSharp } from "react-icons/io5";
import { IoPencilSharp } from "react-icons/io5";
import { IoMapOutline } from "react-icons/io5";

const UserAddressCard = (props) => {
  const { className } = props;
  return (
    <div className={className}>
      <IoCloseCircleSharp className="absolute -top-2 -right-2 text-2xl hover:text-primary cursor-pointer transition duration-500" />
      <h3 className="font-bold text-2xl my-4">
        <IoLocationOutline>Nombre</IoLocationOutline>
      </h3>
      <p className="text-md">Direccion</p>
      <div className="my-4 flex items-center cursor-pointer text-primary justify-between">
        <IoPencilSharp></IoPencilSharp>
        Editar
        <button className="text-primary hover:text-gray-500 transition duration-300 font-bold flex">
          <IoMapOutline></IoMapOutline>
          Ver en mapa
        </button>
      </div>
    </div>
  );
};

export default UserAddressCard;
