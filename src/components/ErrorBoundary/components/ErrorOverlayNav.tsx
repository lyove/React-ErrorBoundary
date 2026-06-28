import React from 'react';

interface VersionInfo {
  version: string;
  latestVersion?: string;
  bundler?: string;
}

interface ErrorOverlayNavProps {
  versionInfo: VersionInfo;
  errorIndex?: number;
  totalErrors?: number;
  onPrevError?: () => void;
  onNextError?: () => void;
}

const NotchTailSVG: React.FC<{ idPrefix: string }> = ({ idPrefix }) => {
  const svgContent = `
    <mask id="${idPrefix}-mask" maskUnits="userSpaceOnUse" x="0" y="-1" width="60" height="43" style="mask-type: alpha;">
      <mask id="${idPrefix}-mask-inner" maskUnits="userSpaceOnUse" x="0" y="-1" width="60" height="43" fill="black">
        <rect fill="white" y="-1" width="60" height="43"></rect>
        <path d="M1 0L8.0783 0C15.772 0 22.7836 4.41324 26.111 11.3501L34.8889 29.6498C38.2164 36.5868 45.228 41 52.9217 41H60H1L1 0Z"></path>
      </mask>
      <path d="M1 0L8.0783 0C15.772 0 22.7836 4.41324 26.111 11.3501L34.8889 29.6498C38.2164 36.5868 45.228 41 52.9217 41H60H1L1 0Z" fill="white"></path>
      <path d="M1 0V-1H0V0L1 0ZM1 41H0V42H1V41ZM34.8889 29.6498L33.9873 30.0823L34.8889 29.6498ZM26.111 11.3501L27.0127 10.9177L26.111 11.3501ZM1 1H8.0783V-1H1V1ZM60 40H1V42H60V40ZM2 41V0L0 0L0 41H2ZM25.2094 11.7826L33.9873 30.0823L35.7906 29.2174L27.0127 10.9177L25.2094 11.7826ZM52.9217 42H60V40H52.9217V42ZM33.9873 30.0823C37.4811 37.3661 44.8433 42 52.9217 42V40C45.6127 40 38.9517 35.8074 35.7906 29.2174L33.9873 30.0823ZM8.0783 1C15.3873 1 22.0483 5.19257 25.2094 11.7826L27.0127 10.9177C23.5188 3.6339 16.1567 -1 8.0783 -1V1Z" fill="black" mask="url(#${idPrefix}-mask-inner)"></path>
    </mask>
    <g mask="url(#${idPrefix}-mask)">
      <mask id="${idPrefix}-mask-outer" maskUnits="userSpaceOnUse" x="-1" y="0.0244141" width="60" height="43" fill="black">
        <rect fill="white" x="-1" y="0.0244141" width="60" height="43"></rect>
        <path d="M0 1.02441H7.0783C14.772 1.02441 21.7836 5.43765 25.111 12.3746L33.8889 30.6743C37.2164 37.6112 44.228 42.0244 51.9217 42.0244H59H0L0 1.02441Z"></path>
      </mask>
      <path d="M0 1.02441H7.0783C14.772 1.02441 21.7836 5.43765 25.111 12.3746L33.8889 30.6743C37.2164 37.6112 44.228 42.0244 51.9217 42.0244H59H0L0 1.02441Z" fill="var(--background-color)"></path>
      <path d="M0 1.02441L0 0.0244141H-1V1.02441H0ZM0 42.0244H-1V43.0244H0L0 42.0244ZM33.8889 30.6743L32.9873 31.1068L33.8889 30.6743ZM25.111 12.3746L26.0127 11.9421L25.111 12.3746ZM0 2.02441H7.0783V0.0244141H0L0 2.02441ZM59 41.0244H0L0 43.0244H59V41.0244ZM1 42.0244L1 1.02441H-1L-1 42.0244H1ZM24.2094 12.8071L32.9873 31.1068L34.7906 30.2418L26.0127 11.9421L24.2094 12.8071ZM51.9217 43.0244H59V41.0244H51.9217V43.0244ZM32.9873 31.1068C36.4811 38.3905 43.8433 43.0244 51.9217 43.0244V41.0244C44.6127 41.0244 37.9517 36.8318 34.7906 30.2418L32.9873 31.1068ZM7.0783 2.02441C14.3873 2.02441 21.0483 6.21699 24.2094 12.8071L26.0127 11.9421C22.5188 4.65831 15.1567 0.0244141 7.0783 0.0244141V2.02441Z" fill="var(--stroke-color)" mask="url(#${idPrefix}-mask-outer)"></path>
    </g>
  `.trim();

  return (
    <svg
      width="60"
      height="42"
      viewBox="0 0 60 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="error-overlay-notch-tail"
      preserveAspectRatio="none"
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  );
};

const ErrorOverlayNav: React.FC<ErrorOverlayNavProps> = ({ 
  versionInfo, 
  errorIndex = 0, 
  totalErrors = 1,
  onPrevError,
  onNextError
}) => {
  const isOutdated = versionInfo.latestVersion && 
    versionInfo.version !== versionInfo.latestVersion;

  const getStalenessClass = () => {
    if (!versionInfo.latestVersion) return 'unknown';
    if (!isOutdated) return 'fresh';
    return 'outdated';
  };

  const isFirstError = errorIndex === 0;
  const isLastError = errorIndex >= totalErrors - 1;

  return (
    <>
      <div className="error-overlay-notch" data-side="left">
        <nav className="error-overlay-pagination dialog-exclude-closing-from-outside-click">
          <button
            type="button"
            disabled={isFirstError || !onPrevError}
            aria-disabled={isFirstError}
            className="error-overlay-pagination-button nextjs-dialog-error-previous"
            onClick={onPrevError}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="previous"
              className="error-overlay-pagination-button-icon"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M9.24996 12.0608L8.71963 11.5304L5.89641 8.70722C5.50588 8.3167 5.50588 7.68353 5.89641 7.29301L8.71963 4.46978L9.24996 3.93945L10.3106 5.00011L9.78029 5.53044L7.31062 8.00011L9.78029 10.4698L10.3106 11.0001L9.24996 12.0608Z"
                fill="currentColor"
              />
            </svg>
          </button>
          <div className="error-overlay-pagination-count">
            <span className="nextjs-dialog-error-index">{errorIndex + 1}/</span>
            <span className="nextjs-dialog-header-total-count">{totalErrors}</span>
          </div>
          <button
            type="button"
            disabled={isLastError || !onNextError}
            aria-disabled={isLastError}
            className="error-overlay-pagination-button nextjs-dialog-error-next"
            onClick={onNextError}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="error-overlay-pagination-button-icon"
              aria-label="next"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M6.75011 3.93945L7.28044 4.46978L10.1037 7.29301C10.4942 7.68353 10.4942 8.3167 10.1037 8.70722L7.28044 11.5304L6.75011 12.0608L5.68945 11.0001L6.21978 10.4698L8.68945 8.00011L6.21978 5.53044L5.68945 5.00011L6.75011 3.93945Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </nav>
        <NotchTailSVG idPrefix="left" />
      </div>

      <div className="error-overlay-notch" data-side="right">
        <a
          className="nextjs-container-build-error-version-status dialog-exclude-closing-from-outside-click"
          target="_blank"
          rel="noopener noreferrer"
          href="https://nextjs.org/docs/messages/version-staleness"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`version-staleness-indicator ${getStalenessClass()}`}
          >
            <circle cx="7" cy="7" r="5.5" strokeWidth="3" />
          </svg>
          <span className="nextjs-version-checker">
            Next.js {versionInfo.version}
            {isOutdated && ' (outdated)'}
          </span>
          {versionInfo.bundler && (
            <span className="turbopack-text">{versionInfo.bundler}</span>
          )}
        </a>
        <NotchTailSVG idPrefix="right" />
      </div>
    </>
  );
};

export default ErrorOverlayNav;