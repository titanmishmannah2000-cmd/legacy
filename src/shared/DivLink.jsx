import { forwardRef } from 'react';
import { Link as RRLink, NavLink as RRNavLink } from 'react-router-dom';
import { useDivision } from './Division.jsx';

// Links inside a catalogue are written as "/collections", "/quote"... and are
// prefixed with the current catalogue ("/leather/collections"). Pass `raw` to
// link outside the catalogue, or `div` to link into the other catalogue.
function usePrefixed(to, raw, div) {
  const current = useDivision();
  if (raw || typeof to !== 'string' || !to.startsWith('/')) return to;
  const base = `/${div || current}`;
  return to === '/' ? base : `${base}${to}`;
}

export const Link = forwardRef(function Link({ to, raw, div, ...rest }, ref) {
  return <RRLink ref={ref} to={usePrefixed(to, raw, div)} {...rest} />;
});

export const NavLink = forwardRef(function NavLink({ to, raw, div, ...rest }, ref) {
  return <RRNavLink ref={ref} to={usePrefixed(to, raw, div)} {...rest} />;
});
