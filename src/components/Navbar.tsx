
import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Building2 } from 'lucide-react';

const STATES = [
  { name: 'Andhra Pradesh', slug: 'andhra-pradesh' },
  { name: 'Arunachal Pradesh', slug: 'arunachal-pradesh' },
  { name: 'Assam', slug: 'assam' },
  { name: 'Bihar', slug: 'bihar' },
  { name: 'Chhattisgarh', slug: 'chhattisgarh' },
  { name: 'Goa', slug: 'goa' },
  { name: 'Gujarat', slug: 'gujarat' },
  { name: 'Haryana', slug: 'haryana' },
  { name: 'Himachal Pradesh', slug: 'himachal-pradesh' },
  { name: 'Jharkhand', slug: 'jharkhand' },
  { name: 'Karnataka', slug: 'karnataka' },
  { name: 'Kerala', slug: 'kerala' },
  { name: 'Madhya Pradesh', slug: 'madhya-pradesh' },
  { name: 'Maharashtra', slug: 'maharashtra' },
  { name: 'Manipur', slug: 'manipur' },
  { name: 'Meghalaya', slug: 'meghalaya' },
  { name: 'Mizoram', slug: 'mizoram' },
  { name: 'Nagaland', slug: 'nagaland' },
  { name: 'Odisha', slug: 'odisha' },
  { name: 'Punjab', slug: 'punjab' },
  { name: 'Rajasthan', slug: 'rajasthan' },
  { name: 'Sikkim', slug: 'sikkim' },
  { name: 'Tamil Nadu', slug: 'tamil-nadu' },
  { name: 'Telangana', slug: 'telangana' },
  { name: 'Tripura', slug: 'tripura' },
  { name: 'Uttar Pradesh', slug: 'uttar-pradesh' },
  { name: 'Uttarakhand', slug: 'uttarakhand' },
  { name: 'West Bengal', slug: 'west-bengal' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleStateChange = (slug: string) => {
    if (slug) navigate(`/properties/${slug}`);
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-gold-400' : 'text-forest-100 hover:text-gold-300'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-forest-800 bg-forest-950/95 backdrop-blur-md shadow-lg'
          : 'border-transparent bg-forest-950/80 backdrop-blur-sm'
      }`}
    >
      <div className="container-pro flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
            <Building2 size={20} strokeWidth={2.2} />
          </span>
          <span className="text-xl font-semibold tracking-tight text-white">
            KState<span className="text-gold-400">Pro</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/properties" className={linkClass}>Properties</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>

          <select
            aria-label="Select State"
            defaultValue=""
            onChange={(e) => handleStateChange(e.target.value)}
            className="max-w-40 rounded-lg border border-forest-700 bg-forest-900 px-3 py-2 text-sm text-white"
          >
            <option value="" disabled>Select State</option>
            {STATES.map((state) => (
              <option key={state.slug} value={state.slug}>{state.name}</option>
            ))}
          </select>
        </nav>

        <Link
          to="/login"
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          Login
        </Link>

        <div className="w-full md:hidden">
          <label className="mb-1 block text-xs text-forest-300">
            Find Properties by State
          </label>
          <select
            aria-label="Select State"
            defaultValue=""
            onChange={(e) => handleStateChange(e.target.value)}
            className="w-full rounded-lg border border-forest-700 bg-forest-900 px-3 py-2.5 text-sm text-white"
          >
            <option value="" disabled>Select Your State</option>
            {STATES.map((state) => (
              <option key={state.slug} value={state.slug}>{state.name}</option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}
