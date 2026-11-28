
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProperties } from '@/lib/propertyService';
import type { Property } from '@/lib/types';
import PropertyCard from '@/components/PropertyCard';

const STATES: Record<string, string> = {
  'andhra-pradesh': 'Andhra Pradesh',
  'arunachal-pradesh': 'Arunachal Pradesh',
  assam: 'Assam',
  bihar: 'Bihar',
  chhattisgarh: 'Chhattisgarh',
  goa: 'Goa',
  gujarat: 'Gujarat',
  haryana: 'Haryana',
  'himachal-pradesh': 'Himachal Pradesh',
  jharkhand: 'Jharkhand',
  karnataka: 'Karnataka',
  kerala: 'Kerala',
  'madhya-pradesh': 'Madhya Pradesh',
  maharashtra: 'Maharashtra',
  manipur: 'Manipur',
  meghalaya: 'Meghalaya',
  mizoram: 'Mizoram',
  nagaland: 'Nagaland',
  odisha: 'Odisha',
  punjab: 'Punjab',
  rajasthan: 'Rajasthan',
  sikkim: 'Sikkim',
  'tamil-nadu': 'Tamil Nadu',
  telangana: 'Telangana',
  tripura: 'Tripura',
  'uttar-pradesh': 'Uttar Pradesh',
  uttarakhand: 'Uttarakhand',
  'west-bengal': 'West Bengal',
};

export default function StateProperties() {
  const { stateSlug } = useParams();
  const stateName = stateSlug ? STATES[stateSlug] : undefined;

  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!stateName) {
      setLoading(false);
      return;
    }

    document.title = `Properties in ${stateName} | KStatePro`;

    let cancelled = false;

    getProperties()
      .then((allProperties) => {
        if (!cancelled) {
          setProperties(
            allProperties.filter(
              (property) =>
                property.state.toLowerCase() === stateName.toLowerCase()
            )
          );
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [stateName]);

  if (!stateName) {
    return (
      <div className="container-pro py-20 text-center">
        <h1 className="text-3xl font-semibold text-white">
          State not found
        </h1>
        <Link to="/" className="mt-5 inline-block text-gold-400">
          Go to Home
        </Link>
      </div>
    );
  }

  return (
    <div>
      <section className="border-b border-forest-800 bg-forest-900/40 py-14 lg:py-16">
        <div className="container-pro text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            KStatePro Real Estate
          </p>

          <h1 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
            Buy, Sell & Rent Properties in {stateName}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-forest-300">
            Explore apartments, villas, houses and plots across {stateName}.
            Find a property that matches your needs with KStatePro.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container-pro">
          <h2 className="mb-6 font-display text-2xl font-semibold text-white">
            Properties in {stateName}
          </h2>

          {loading ? (
            <p className="text-forest-300">Loading properties...</p>
          ) : properties.length > 0 ? (
            <>
              <p className="mb-6 text-sm text-forest-300">
                {properties.length} properties found
              </p>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {properties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            </>
          ) : (
            <div className="card-dark rounded-xl px-8 py-12 text-center">
              <h3 className="font-display text-xl text-white">
                New listings coming soon!
              </h3>

              <p className="mt-3 text-forest-300">
                There are no properties listed in {stateName} yet.
                You can contact us or list your property.
              </p>

              <Link
                to="/sell"
                className="btn-primary mt-6 inline-flex"
              >
                List Your Property
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
