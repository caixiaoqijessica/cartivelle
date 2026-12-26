/** A pencil-sketch traveller in a sun hat, standing in until there's a real passport photo. */
export function PortraitSketch({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 160"
      className={className}
      fill="none"
      stroke="#2f4a7a"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M0 0H120V160H0Z" fill="#e9e3d2" stroke="none" />
      {/* shoulders */}
      <path d="M12 160C14 130 32 119 48 116C54 124 66 124 72 116C88 119 106 130 108 160" fill="#c9d6d3" />
      {/* hair, face and neck */}
      <path d="M37 64C32 86 34 104 40 112C52 116 68 116 80 112C86 104 88 86 83 64Z" fill="#6b5a4a" />
      <path d="M52 98V113C55 120 65 120 68 113V98" fill="#f6ead6" />
      <path d="M42 66C41 90 50 103 60 103C70 103 79 90 78 66Z" fill="#f6ead6" />
      {/* sun hat */}
      <path d="M38 60C38 34 48 26 60 26C72 26 82 34 82 60" fill="#e6cfa8" />
      <path d="M38 53C50 59 70 59 82 53V62H38Z" fill="#c17f59" />
      <path d="M16 66C26 56 94 56 104 66C92 75 28 75 16 66Z" fill="#e6cfa8" />
      {/* a paintbrush tucked in the pocket */}
      <path d="M86 150L92 128" stroke="#9c5a37" strokeWidth="3" />
      <path d="M92 128C90 122 94 118 96 114C97 120 97 125 92 128Z" fill="#2f6f73" stroke="#2f6f73" strokeWidth="1" />
    </svg>
  );
}
