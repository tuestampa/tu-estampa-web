import laptop from "@/assets/laptop.png";
import people from "@/assets/people.png";
import store from "@/assets/store.png";

const ImagePreview = () => {
  return (
    <div className="flex flex-col items-center p-4 w-full md:w-1/2">
      <div className="flex justify-center p-4 w-full">
        <img
          src={laptop}
          alt="Laptop and Book"
          width={384}
          height={224}
          className="w-96 max-w-md h-48 rounded-lg"
        />
      </div>
      <div className="grid grid-cols-2 gap-4 mt-4 w-full">
        <div className="flex justify-center">
          <img
            src={people}
            alt="Person"
            width={192}
            height={96}
            className="w-96 max-w-xs h-48 object-cover rounded-lg"
          />
        </div>
        <div className="flex justify-center">
          <img
            src={store}
            alt="Cafe"
            width={192}
            height={96}
            className="w-96 max-w-xs h-48 object-cover rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};
export default ImagePreview;
