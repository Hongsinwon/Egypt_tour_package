import Image from "next/image";

type Props = {
  className: string;
  src: string;
  alt: string;
  sizes: string;
};

export default function Photo({ className, src, alt, sizes }: Props) {
  return (
    <div className={className}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        style={{ objectFit: "cover" }}
      />
    </div>
  );
}
