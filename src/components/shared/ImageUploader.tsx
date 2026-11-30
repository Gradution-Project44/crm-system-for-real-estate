import { useRef, useState } from "react";
import { X } from "lucide-react";
import { uploadPropertyImage } from "@/api";
import { Button } from "@/components/UI/button";
import type { IImageUploaderProps } from "@/interfaces";

const ImageUploader = ({ value, onChange, max = 8 }: IImageUploaderProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFiles = async (files: FileList | null) => {
    if (!files) return;
    setUploading(true);
    setError("");
    try {
      const selected = Array.from(files).slice(0, max - value.length);
      const urls = await Promise.all(
        selected.map((f) => uploadPropertyImage(f)),
      );
      onChange([...value, ...urls]);
    } catch {
      setError("Upload failed, try again");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const remove = (url: string) => onChange(value.filter((u) => u !== url));
  const makeCover = (url: string) =>
    onChange([url, ...value.filter((u) => u !== url)]);

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2">
        {value.map((url, i) => (
          <div
            key={url}
            className="relative aspect-4/3 overflow-hidden rounded-md border border-[#E3DDD1]"
          >
            <img src={url} alt="" className="size-full object-cover" />
            {i === 0 ? (
              <span className="absolute left-1 top-1 rounded bg-[#C8793B] px-1.5 text-[11px] font-semibold text-white">
                Cover
              </span>
            ) : (
              <button
                type="button"
                onClick={() => makeCover(url)}
                className="absolute cursor-pointer left-1 top-1 rounded bg-white/90 px-1.5 text-[11px] font-semibold text-[#0B4F4A]"
              >
                Make cover
              </button>
            )}
            <button
              type="button"
              aria-label="Remove image"
              onClick={() => remove(url)}
              className="absolute cursor-pointer right-1 top-1 flex size-6 items-center justify-center rounded-full bg-white/90 text-[#18292A]"
            >
              <X className="size-4" />
            </button>
          </div>
        ))}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />
      <Button
        type="button"
        variant="brand-outline"
        size="sm"
        disabled={uploading || value.length >= max}
        onClick={() => inputRef.current?.click()}
      >
        {uploading ? "Uploading..." : "Add images"}
      </Button>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default ImageUploader;
