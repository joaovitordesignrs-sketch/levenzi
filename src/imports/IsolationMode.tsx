import svgPaths from "./svg-4ljfpfkx7y";

interface IsolationModeProps {
  white?: boolean;
}

export default function IsolationMode({ white = false }: IsolationModeProps) {
  const blueColor = white ? "#FFFFFF" : "#004256";
  const goldColor = white ? "#FFFFFF" : "#D0B14B";

  return (
    <svg className="block h-full w-auto" fill="none" preserveAspectRatio="xMinYMid meet" viewBox="0 0 453.54 138.41">
      <g clipPath="url(#clip0_7_95)" id="Isolation_Mode">
        <path d={svgPaths.p6d5b80} fill={blueColor} id="Vector" />
        <path clipRule="evenodd" d={svgPaths.pd72340} fill={goldColor} fillRule="evenodd" id="Vector_2" />
        <path clipRule="evenodd" d={svgPaths.p58040f0} fill={blueColor} fillRule="evenodd" id="Vector_3" />
        <path clipRule="evenodd" d={svgPaths.p159d9100} fill={blueColor} fillRule="evenodd" id="Vector_4" />
        <path clipRule="evenodd" d={svgPaths.p2fa5d870} fill={blueColor} fillRule="evenodd" id="Vector_5" />
        <path clipRule="evenodd" d={svgPaths.p226d42f0} fill={blueColor} fillRule="evenodd" id="Vector_6" />
        <path clipRule="evenodd" d={svgPaths.p2e107300} fill={blueColor} fillRule="evenodd" id="Vector_7" />
        <path clipRule="evenodd" d={svgPaths.p2e748c80} fill={blueColor} fillRule="evenodd" id="Vector_8" />
        <path clipRule="evenodd" d={svgPaths.p231a480} fill={blueColor} fillRule="evenodd" id="Vector_9" />
        <path clipRule="evenodd" d={svgPaths.p8d2e680} fill={blueColor} fillRule="evenodd" id="Vector_10" />
      </g>
      <defs>
        <clipPath id="clip0_7_95">
          <rect fill="white" height="138.41" width="453.54" />
        </clipPath>
      </defs>
    </svg>
  );
}