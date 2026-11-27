import PropTypes from "prop-types";

const drawings = {
  arrowUp: <><path d="M12 19V5" /><path d="m5 12 7-7 7 7" /></>,
  bulb: <><path d="M9 18h6" /><path d="M10 22h4" /><path d="M8.2 14.5A7 7 0 1 1 15.8 14.5c-.9.7-1.3 1.6-1.5 2.5h-4.6c-.2-.9-.6-1.8-1.5-2.5Z" /></>,
  chevron: <path d="m7 10 5 5 5-5" />,
  code: <><path d="m8 8-4 4 4 4" /><path d="m16 8 4 4-4 4" /><path d="m14 5-4 14" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2.3 4.7-4.7 2.3 2.3-4.7 4.7-2.3Z" /></>,
  menu: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M9 4v16" /></>,
  message: <><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5A7.5 7.5 0 0 1 10.5 7H12" /><path d="M15 3h6v6" /><path d="m21 3-8 8" /></>,
  plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
  sparkles: <><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" /><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z" /><path d="m5 15 .7 1.3L7 17l-1.3.7L5 19l-.7-1.3L3 17l1.3-.7L5 15Z" /></>,
};

function Icon({ name, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {drawings[name]}
    </svg>
  );
}

Icon.propTypes = {
  name: PropTypes.oneOf(Object.keys(drawings)).isRequired,
  size: PropTypes.number,
};

export default Icon;
