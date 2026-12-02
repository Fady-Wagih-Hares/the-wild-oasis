// Central place for responsive breakpoints (desktop-first, max-width queries).
// `em` units in media queries are relative to the browser default (16px),
// so they are not affected by the 62.5% root font-size trick.
//
// laptop    <= 1400px  -> narrower sidebar, tighter paddings
// tabletLg  <= 1200px  -> sidebar collapses into an icon rail
// tablet    <=  768px  -> sidebar becomes a bottom navigation bar
// mobile    <=  576px  -> phones: single-column layouts, stacked controls

const size = {
  laptop: "87.5em",
  tabletLg: "75em",
  tablet: "48em",
  mobile: "36em",
};

export const device = {
  laptop: `(max-width: ${size.laptop})`,
  tabletLg: `(max-width: ${size.tabletLg})`,
  tablet: `(max-width: ${size.tablet})`,
  mobile: `(max-width: ${size.mobile})`,
};
