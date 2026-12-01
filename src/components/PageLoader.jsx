import { useLocation } from 'react-router-dom';
import { getRouteMeta } from '../seo/routeMeta';

// Shown while a lazy page loads. It also carries the page heading and summary,
// so the prerendered HTML of browser-only tools still has real content.
export default function PageLoader() {
  const { pathname } = useLocation();
  const meta = getRouteMeta(pathname);
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#e9eef5] px-6 py-24 text-center text-slate-600">
      <div className="relative mb-6 flex h-11 w-11 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-slate-300 border-t-blue-600" />
        <div className="h-2.5 w-2.5 rounded-full bg-blue-600" />
      </div>
      {meta && (
        <>
          <h1 className="mx-auto max-w-3xl text-3xl font-black tracking-tight text-slate-950">
            {meta.title.split(' | ')[0]}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">{meta.description}</p>
        </>
      )}
      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-blue-700">
        Loading...
      </p>
    </div>
  );
}
