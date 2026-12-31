/**
 * Dynamic Enterprise Branding Configuration for Demo ERP
 */

export interface BrandConfig {
  isAlm: boolean;
  code: 'DEMO' | 'ALM';
  name: string;
  fullName: string;
  brandWord1: string;
  brandWord2: string;
  brandSuffix: string;
  shortName: string;
  portalName: string;
  adminEmail: string;
  supportPhone: string;
  address: string;
  tagline: string;
}

export function detectIsAlm(): boolean {
  return true;
}

export function getBrandConfig(): BrandConfig {
  return {
    isAlm: true,
    code: 'DEMO',
    name: 'Demo ERP',
    fullName: 'Demo ERP',
    brandWord1: 'JAWAID',
    brandWord2: 'JAKWANI',
    brandSuffix: '& SONS',
    shortName: 'DEMO',
    portalName: 'Demo ERP (DEMO)',
    adminEmail: 'admin@jawaidjakwani.com',
    supportPhone: '0312-8039911',
    address: 'Main Showroom & Warehouse, Pakistan',
    tagline: 'Cloth Retail & Wholesale Management Suite',
  };
}
