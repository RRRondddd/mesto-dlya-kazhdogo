import {Link, useLocation, useResolvedPath} from 'react-router-dom';
import type {LinkProps} from 'react-router-dom';

export const reducedMotion = '(prefers-reduced-motion: reduce)';

export function AppLink(props: LinkProps) {
  const {pathname} = useLocation();
  const destination = useResolvedPath(props.to, {relative: props.relative});
  const animate = pathname !== destination.pathname && !window.matchMedia(reducedMotion).matches;
  return <Link {...props} viewTransition={animate}/>;
}
