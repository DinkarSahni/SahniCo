import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Package, TrendingUp, Info } from 'lucide-react';
import { Input } from '../ui/input';
import { Card } from '../ui/card';

interface GSTItem {
  hsn: string;
  description: string;
  rate: number;
  category: string;
  exemptions?: string;
}

const gstDatabase: GSTItem[] = [
  { hsn: '0801', description: 'Coconuts, Brazil nuts and cashew nuts', rate: 5, category: 'Agriculture' },
  { hsn: '1001', description: 'Wheat and meslin', rate: 0, category: 'Agriculture', exemptions: 'Basic food items' },
  { hsn: '1006', description: 'Rice', rate: 0, category: 'Agriculture', exemptions: 'Basic food items' },
  { hsn: '0402', description: 'Milk and cream (powder)', rate: 5, category: 'Dairy' },
  { hsn: '0713', description: 'Dried leguminous vegetables (pulses)', rate: 0, category: 'Agriculture', exemptions: 'Basic food items' },
  { hsn: '1701', description: 'Cane or beet sugar', rate: 5, category: 'Food Products' },
  { hsn: '1901', description: 'Malt extract, food preparations of flour', rate: 18, category: 'Processed Food' },
  { hsn: '2106', description: 'Food preparations (Ice cream, instant food mixes)', rate: 18, category: 'Processed Food' },
  { hsn: '2201', description: 'Waters (including mineral waters)', rate: 12, category: 'Beverages' },
  { hsn: '2202', description: 'Aerated waters, beverages', rate: 28, category: 'Beverages' },
  { hsn: '2203', description: 'Beer made from malt', rate: 28, category: 'Beverages' },
  { hsn: '2523', description: 'Portland cement', rate: 28, category: 'Construction' },
  { hsn: '2710', description: 'Petroleum oils (excluding crude)', rate: 18, category: 'Petroleum' },
  { hsn: '3004', description: 'Medicaments (including allopathic)', rate: 12, category: 'Pharmaceuticals' },
  { hsn: '3808', description: 'Insecticides, fungicides', rate: 18, category: 'Chemicals' },
  { hsn: '4901', description: 'Printed books, brochures', rate: 0, category: 'Printing', exemptions: 'Educational material' },
  { hsn: '4902', description: 'Newspapers, journals, periodicals', rate: 0, category: 'Printing', exemptions: 'Educational material' },
  { hsn: '5208', description: 'Woven fabrics of cotton', rate: 5, category: 'Textiles' },
  { hsn: '6110', description: 'Jerseys, pullovers, cardigans', rate: 12, category: 'Garments' },
  { hsn: '6201', description: 'Men\'s overcoats, jackets', rate: 12, category: 'Garments' },
  { hsn: '6403', description: 'Footwear with leather uppers', rate: 18, category: 'Footwear' },
  { hsn: '7113', description: 'Articles of jewellery', rate: 3, category: 'Jewellery' },
  { hsn: '7323', description: 'Table, kitchen articles of iron/steel', rate: 18, category: 'Utensils' },
  { hsn: '8414', description: 'Air pumps, air/gas compressors', rate: 18, category: 'Machinery' },
  { hsn: '8471', description: 'Automatic data processing machines (computers)', rate: 18, category: 'Electronics' },
  { hsn: '8517', description: 'Telephone sets, smartphones', rate: 18, category: 'Electronics' },
  { hsn: '8528', description: 'Television receivers', rate: 18, category: 'Electronics' },
  { hsn: '8702', description: 'Motor vehicles for transport (buses)', rate: 28, category: 'Automobiles' },
  { hsn: '8703', description: 'Motor cars and vehicles (< 1200cc petrol)', rate: 28, category: 'Automobiles' },
  { hsn: '8704', description: 'Motor vehicles for goods transport', rate: 28, category: 'Automobiles' },
  { hsn: '9401', description: 'Seats and parts thereof', rate: 18, category: 'Furniture' },
  { hsn: '9403', description: 'Other furniture and parts', rate: 18, category: 'Furniture' },
  { hsn: '9503', description: 'Toys, puzzles, scale models', rate: 12, category: 'Toys' },
];

export default function GSTRateFinder() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(gstDatabase.map(item => item.category)))];

  const filteredItems = gstDatabase.filter(item => {
    const matchesSearch = 
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.hsn.includes(searchTerm) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getRateColor = (rate: number) => {
    if (rate === 0) return 'text-green-400';
    if (rate <= 5) return 'text-blue-400';
    if (rate <= 12) return 'text-yellow-400';
    if (rate <= 18) return 'text-orange-400';
    return 'text-red-400';
  };

  const getRateBg = (rate: number) => {
    if (rate === 0) return 'bg-green-500/10 border-green-500/30';
    if (rate <= 5) return 'bg-blue-500/10 border-blue-500/30';
    if (rate <= 12) return 'bg-yellow-500/10 border-yellow-500/30';
    if (rate <= 18) return 'bg-orange-500/10 border-orange-500/30';
    return 'bg-red-500/10 border-red-500/30';
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="p-8 bg-black border-[#628ca2]/20">
          <h2 className="flex items-center gap-3 text-2xl font-light tracking-wider mb-8">
            <Package className="w-6 h-6 text-[#628ca2]" />
            GST RATE FINDER
          </h2>

          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/40 w-5 h-5" />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by HSN code, product description, or category..."
                className="pl-12 bg-black border-white/20"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-8">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 border text-sm font-light tracking-wider transition-all ${
                  selectedCategory === category
                    ? 'border-[#628ca2] bg-[#628ca2]/20 text-[#628ca2]'
                    : 'border-white/20 hover:border-[#628ca2]/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* GST Rate Legend */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8 p-6 bg-white/5 border border-white/10">
            {[
              { rate: 0, label: 'Exempt' },
              { rate: 5, label: '5% GST' },
              { rate: 12, label: '12% GST' },
              { rate: 18, label: '18% GST' },
              { rate: 28, label: '28% GST' }
            ].map(item => (
              <div key={item.rate} className="text-center">
                <div className={`text-2xl font-light mb-1 ${getRateColor(item.rate)}`}>
                  {item.rate}%
                </div>
                <div className="text-xs text-white/60 font-light">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Results */}
          <div className="space-y-4">
            {filteredItems.length > 0 ? (
              filteredItems.map((item, index) => (
                <motion.div
                  key={item.hsn}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`border p-6 ${getRateBg(item.rate)}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm text-white/60 font-light">HSN {item.hsn}</span>
                        <span className="text-xs px-3 py-1 bg-white/10 text-white/70 font-light">
                          {item.category}
                        </span>
                      </div>
                      <h4 className="font-light text-lg mb-2">{item.description}</h4>
                      {item.exemptions && (
                        <div className="flex items-start gap-2 text-sm text-white/60">
                          <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
                          <span className="font-light">{item.exemptions}</span>
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <div className={`text-4xl font-light ${getRateColor(item.rate)}`}>
                        {item.rate}%
                      </div>
                      <div className="text-xs text-white/40 font-light mt-1">GST Rate</div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 text-sm pt-4 border-t border-white/10">
                    <div>
                      <span className="text-white/40">CGST:</span>
                      <p className="font-light">{(item.rate / 2).toFixed(1)}%</p>
                    </div>
                    <div>
                      <span className="text-white/40">SGST:</span>
                      <p className="font-light">{(item.rate / 2).toFixed(1)}%</p>
                    </div>
                    <div>
                      <span className="text-white/40">IGST:</span>
                      <p className="font-light">{item.rate}%</p>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-white/20 mx-auto mb-4" />
                <p className="text-white/40 font-light">
                  No items found matching your search.
                </p>
              </div>
            )}
          </div>

          {/* Info Section */}
          <div className="mt-8 p-6 bg-[#628ca2]/10 border border-[#628ca2]/30">
            <h4 className="flex items-center gap-2 mb-3 font-light">
              <Info className="w-5 h-5 text-[#628ca2]" />
              Important Information
            </h4>
            <ul className="space-y-2 text-sm text-white/70 font-light">
              <li>• GST rates are subject to change based on government notifications</li>
              <li>• Actual rates may vary based on specific product specifications and use</li>
              <li>• This is a reference tool - consult official GST portal for definitive rates</li>
              <li>• Some items may have additional cess over and above the GST rate</li>
              <li>• Certain items may qualify for exemptions under specific conditions</li>
            </ul>
          </div>
        </Card>
      </motion.div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        {[
          { label: 'Total Items', value: gstDatabase.length, icon: Package },
          { label: 'Categories', value: categories.length - 1, icon: TrendingUp },
          { label: 'Search Results', value: filteredItems.length, icon: Search },
          { label: 'Exempt Items', value: gstDatabase.filter(i => i.rate === 0).length, icon: Info }
        ].map((stat, index) => (
          <Card key={stat.label} className="p-6 bg-black border-[#628ca2]/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white/60 text-sm font-light">{stat.label}</span>
              <stat.icon className="w-5 h-5 text-[#628ca2]" />
            </div>
            <p className="text-3xl font-light text-[#628ca2]">{stat.value}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
