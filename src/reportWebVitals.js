
/**
 * Web Vitals Reporting
 *
 * This module exports a function, `reportWebVitals`, which sets up the reporting of web vitals.
 * It takes a callback function `onPerfEntry` and, if provided and is a function, imports the 'web-vitals' library
 * to collect and report Core Web Vitals metrics such as CLS, FID, FCP, LCP, and TTFB.
 *
 * @file Web Vitals Reporting
 * @see {@link https://web.dev/vitals/ | Web Vitals}
 * @see {@link https://github.com/GoogleChrome/web-vitals | web-vitals GitHub Repository}
 */

const reportWebVitals = onPerfEntry => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(onPerfEntry);
      getFID(onPerfEntry);
      getFCP(onPerfEntry);
      getLCP(onPerfEntry);
      getTTFB(onPerfEntry);
    });
  }
};

export default reportWebVitals;
