
const ArrowMinimize = ({ color = "#363447", size = 24, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M13.4141 10.5858H17.6572M13.4141 10.5858L13.4146 6.34314M13.4141 10.5858L18.6567 5.34314M10.5859 13.4142H6.34326M10.5859 13.4142V17.6568M10.5859 13.4142L5.34326 18.6568"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default ArrowMinimize;
