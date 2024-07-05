import {
  IoLocationOutline,
  IoCloseCircleSharp,
  IoPencilSharp,
} from "react-icons/io5";

interface UserAddressCardProps {
  className: string;
}

const UserAddressCard: React.FC<UserAddressCardProps> = (props) => {
  const { className } = props;
  return (
    <div className={className}>
      <IoCloseCircleSharp className="absolute -top-2 -right-2 text-2xl hover:text-primary cursor-pointer transition duration-500" />
      <h3 className="font-bold text-2xl my-4">
        <IoLocationOutline />
        Juan Silva
      </h3>
      <p className="text-md">Buenos Aires, Argentina</p>
      <div className="my-4 flex items-center cursor-pointer text-primary ">
        <IoPencilSharp />
        Editar
      </div>
    </div>
  );
};

export default UserAddressCard;
