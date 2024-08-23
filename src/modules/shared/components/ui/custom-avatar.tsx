import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/modules/shared/components/ui/avatar";
import { AvatarProps } from "@radix-ui/react-avatar";

export interface CustomerAvatarProps extends AvatarProps {
  src: string;
  alt: string;
  fallback: string;
  preventFallbackCutting?: boolean;
}

const CustomAvatar = ({
  src,
  alt,
  fallback,
  preventFallbackCutting = false,
  ...props
}: CustomerAvatarProps) => {
  const finalFallback = preventFallbackCutting
    ? fallback
    : fallback.substring(0, 2).toUpperCase();

  return (
    <Avatar {...props}>
      <AvatarImage src={src} alt={alt} />
      <AvatarFallback>{finalFallback}</AvatarFallback>
    </Avatar>
  );
};

export default CustomAvatar;
