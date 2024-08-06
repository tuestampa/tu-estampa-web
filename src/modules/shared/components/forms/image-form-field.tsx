import { forwardRef, useCallback, useId, useState } from "react";
import { cn } from "../../lib";

export interface ImageFormFieldProps {
  id?: string;
  name: string;
  onBlur?: () => void;
  onChange?: (file: File | undefined) => void;
  disabled?: boolean;
  className?: string;
  imageClassName?: string;
  placeholder?: string;
  initialImagePreview?: string | File;
}

const ImageFormField = forwardRef<HTMLInputElement, ImageFormFieldProps>(
  (
    {
      id,
      name,
      onChange,
      onBlur,
      disabled,
      className,
      imageClassName,
      placeholder = "Selecciona la imagen",
      initialImagePreview = "",
    }: ImageFormFieldProps,
    ref
  ) => {
    const finalId = id ?? useId();

    const parsedInitialImagePreview =
      initialImagePreview instanceof File
        ? URL.createObjectURL(initialImagePreview)
        : initialImagePreview;

    const [imagePreview, setImagePreview] = useState(parsedInitialImagePreview);

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        onChange?.(file);

        setImagePreview(
          file ? URL.createObjectURL(file) : parsedInitialImagePreview
        );
      },
      [onChange, parsedInitialImagePreview]
    );

    return (
      <div
        className={cn(
          "w-full aspect-square border border-gray-300 border-dashed rounded-md overflow-hidden",
          className
        )}
      >
        <label htmlFor={finalId} className="h-full w-full">
          {imagePreview ? (
            <img
              src={imagePreview}
              alt=""
              className={cn("h-full w-full object-cover", imageClassName)}
            />
          ) : (
            <span className="flex items-center justify-center h-full w-full">
              {placeholder}
            </span>
          )}
        </label>
        <input
          className="hidden"
          type="file"
          ref={ref}
          id={finalId}
          name={name}
          onBlur={onBlur}
          disabled={disabled}
          onChange={handleChange}
        />
      </div>
    );
  }
);

export default ImageFormField;
