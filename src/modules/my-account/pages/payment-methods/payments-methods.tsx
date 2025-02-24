import SectionTitle from "../../components/ui/section-title";
import { Link } from "react-router-dom";

const PaymentCard = () => {
  return (
    <div>
      <SectionTitle>Mis Métodos de Pago</SectionTitle>
      <Link to="https://www.mercadolibre.com/jms/mla/lgz/login?platform_id=MP&go=https%3A%2F%2Fwww.mercadopago.com.ar%2F&loginType=explicit">
        <div className="border-2 border-primary rounded-md mt-4 cursor-pointer flex flex-col sm:flex-row justify-between items-center shadow-xl overflow-hidden">
          <div className="flex items-center p-4">
            <img
              src="https://i.pinimg.com/originals/71/81/e8/7181e84d50cb87fa4ab9a5a8ab613dbe.jpg"
              alt="Mercado Pago Logo"
              className="h-16 w-16 sm:h-20 sm:w-20 mr-0 sm:mr-4 mb-2 sm:mb-0"
            />
            <p className="text-base sm:text-lg font-semibold text-center sm:text-left">
              MercadoPago
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default PaymentCard;
