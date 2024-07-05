interface ProductQuentionsProps {
  product: string;
  image: string;
  questions: string;
  avatar: string;
  store: string;
  date: string;
}

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/modules/shared/components/ui/avatar";
import { Card } from "@/modules/shared/components/ui/card";

const ProductQuestions: React.FC<ProductQuentionsProps> = ({
  product,
  image,
  questions,
  avatar,
  store,
  date,
}) => {
  return (
    <Card className="p-4 flex justify-between items-center overflow-hidden cursor-pointer rounded-md shadow-md border border-gray-100 space-y-3 bg-white">
      <div className="flex items-center">
        <img src={image} alt={product} className="w-24 h-24" />
        <div className="ml-4">
          <p className="text-primary text-lg font-semibold">{product}</p>
          <p className="text-gray-600 font-base">{questions}</p>
          <p className=" text-gray-400 text-sm">{date}</p>{" "}
        </div>
      </div>
      <div>
        <Avatar>
          <AvatarImage
            src={avatar}
            alt="@shadcn"
            className=" flex justify-center"
          />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <p className="text-primary text-center">{store}</p>
      </div>
    </Card>
  );
};

export default ProductQuestions;
