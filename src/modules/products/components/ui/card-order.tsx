const CardOrder = () => {
  return (
    <div className="max-w-sm mx-auto bg-white shadow-md rounded-lg overflow-hidden border border-gray-300">
      <div className="p-4 flex justify-center">
        <img
          className="w-48 h-48 object-contain"
          src="/src/assets/gorra1.png"
          alt="Product"
        />
      </div>
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2">
          Gorras con red personalizadas
        </div>
        <ul className="text-gray-700 text-base mb-4">
          <li>Unidades: 1,150</li>
          <li>Talla: L</li>
          <li>Color primario: </li>
          <li>Color secundario: </li>
          <li>
            Logo:{" "}
            <img
              src="/src/assets/logo.png"
              alt="Logo"
              className="inline w-10 h-10 ml-2"
            />
          </li>
          <li>
            Tecnica: <span className="font-bold">Impresión DTG</span>
          </li>
        </ul>
        <div className="border-t border-gray-200 pt-4">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal-PaginaWeb</span>
            <span className="font-bold">20%</span>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-bold">$4,025</span>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-gray-600">Costo de envio</span>
            <span className="font-bold">Gratis</span>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between">
          <span className="text-xl font-bold">TOTAL</span>
          <span className="text-xl font-bold">$4,830</span>
        </div>
      </div>
    </div>
  );
};

export default CardOrder;
