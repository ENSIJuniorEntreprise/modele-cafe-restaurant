import { useState } from "react";
import { motion } from "framer-motion";
import { QrCode, Download, Copy, Printer, RefreshCw, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
const generateQRCodes = () => [
    {
        id: "global",
        name: "Global Menu",
        url: "/qr-menu",
        createdAt: new Date(),
        scans: 1234,
    },
    {
        id: "t1",
        name: "Table 1",
        table: "T1",
        url: "/qr-menu?table=1",
        createdAt: new Date(),
        scans: 89,
    },
    {
        id: "t2",
        name: "Table 2",
        table: "T2",
        url: "/qr-menu?table=2",
        createdAt: new Date(),
        scans: 76,
    },
    {
        id: "t3",
        name: "Table 3",
        table: "T3",
        url: "/qr-menu?table=3",
        createdAt: new Date(),
        scans: 102,
    },
    {
        id: "t4",
        name: "Table 4",
        table: "T4",
        url: "/qr-menu?table=4",
        createdAt: new Date(),
        scans: 67,
    },
    {
        id: "t5",
        name: "Table 5",
        table: "T5",
        url: "/qr-menu?table=5",
        createdAt: new Date(),
        scans: 91,
    },
];
const QRCodePreview = ({ config, onSelect }) => {
    return (<motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={onSelect} className="admin-card cursor-pointer group hover:bg-[#3E2D23]/40 transition-colors">
      {/* QR Code Placeholder */}
      <div className="aspect-square bg-cream rounded-xl mb-4 flex items-center justify-center relative overflow-hidden text-espresso">
        <div className="w-3/4 h-3/4 bg-white rounded-lg flex items-center justify-center border-4 border-espresso">
          <QrCode className="w-16 h-16 text-espresso"/>
        </div>
        <div className="absolute inset-0 bg-espresso/90 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="text-sm font-medium text-gold font-serif">Click to manage</span>
        </div>
      </div>

      <div className="text-center">
        <h3 className="font-semibold mb-1 text-cream">{config.name}</h3>
        {config.table && (<span className="inline-block px-2 py-0.5 bg-gold/20 rounded text-xs text-gold mb-2 border border-gold/20">
            {config.table}
          </span>)}
        <p className="text-sm text-cream/50">
          {config.scans.toLocaleString()} scans
        </p>
      </div>
    </motion.div>);
};
const AdminQRCodes = () => {
    const { toast } = useToast();
    const [qrCodes] = useState(generateQRCodes());
    const [selectedQR, setSelectedQR] = useState(null);
    const [copied, setCopied] = useState(false);
    const copyLink = (url) => {
        navigator.clipboard.writeText(`${window.location.origin}${url}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        toast({
            title: "Link Copied!",
            description: "QR menu link has been copied to clipboard.",
        });
    };
    const downloadQR = () => {
        toast({
            title: "Download Started",
            description: "QR code is being downloaded as PNG.",
        });
    };
    return (<div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-cream">QR Code Management</h2>
          <p className="text-cream/70 mt-2">
            Manage QR codes for your digital menu
          </p>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 bg-gold text-white rounded-lg hover:bg-gold/90 transition-colors shadow-sm">
          <RefreshCw className="w-5 h-5"/>
          Generate New QR
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="admin-card">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center border border-gold/20">
              <QrCode className="w-6 h-6 text-gold"/>
            </div>
            <div>
              <p className="text-2xl font-bold text-cream">{qrCodes.length}</p>
              <p className="text-sm text-cream/50">Active QR Codes</p>
            </div>
          </div>
        </div>
        <div className="admin-card">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-900/20 flex items-center justify-center border border-emerald-900/30">
              <span className="text-xl">👀</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-cream">
                {qrCodes.reduce((acc, qr) => acc + qr.scans, 0).toLocaleString()}
              </p>
              <p className="text-sm text-cream/50">Total Scans</p>
            </div>
          </div>
        </div>
        <div className="admin-card">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-900/20 flex items-center justify-center border border-blue-900/30">
              <span className="text-xl">📱</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-cream">Today</p>
              <p className="text-sm text-cream/50">Last Updated</p>
            </div>
          </div>
        </div>
      </div>

      {/* QR Code Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {qrCodes.map((qr, index) => (<motion.div key={qr.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
            <QRCodePreview config={qr} onSelect={() => setSelectedQR(qr)}/>
          </motion.div>))}
      </div>

      {/* Detail Modal */}
      {selectedQR && (<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedQR(null)}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-espresso border border-[#3E2D23] rounded-xl p-6 w-full max-w-md shadow-2xl">
            <div className="text-center mb-6">
              <h2 className="font-serif text-2xl font-bold text-cream">{selectedQR.name}</h2>
              {selectedQR.table && (<span className="inline-block px-3 py-1 bg-gold/10 border border-gold/20 rounded-full text-sm mt-2 text-gold">
                  {selectedQR.table}
                </span>)}
            </div>

            {/* Large QR Preview */}
            <div className="aspect-square bg-cream rounded-xl mb-6 flex items-center justify-center max-w-[250px] mx-auto border-4 border-gold/20">
              <div className="w-3/4 h-3/4 bg-white rounded-lg flex items-center justify-center border border-espresso">
                <QrCode className="w-24 h-24 text-espresso"/>
              </div>
            </div>

            {/* Stats */}
            <div className="flex justify-center gap-8 mb-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-cream">{selectedQR.scans.toLocaleString()}</p>
                <p className="text-sm text-cream/50">Total Scans</p>
              </div>
            </div>

            {/* URL Display */}
            <div className="flex items-center gap-2 p-3 bg-[#251A14] border border-[#3E2D23] rounded-xl mb-6 text-cream/70">
              <code className="flex-1 text-sm truncate">
                {window.location.origin}{selectedQR.url}
              </code>
              <button onClick={() => copyLink(selectedQR.url)} className="p-2 rounded-lg hover:bg-[#3E2D23] transition-colors">
                {copied ? (<Check className="w-4 h-4 text-emerald-400"/>) : (<Copy className="w-4 h-4 text-cream/50"/>)}
              </button>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3">
              <button onClick={downloadQR} className="px-4 py-2 border border-[#3E2D23] text-cream hover:bg-[#3E2D23] rounded-lg transition-colors flex items-center justify-center gap-2">
                <Download className="w-4 h-4"/>
                Download
              </button>
              <button onClick={() => window.print()} className="px-4 py-2 bg-gold text-white rounded-lg hover:bg-gold/90 transition-colors flex items-center justify-center gap-2 shadow-sm">
                <Printer className="w-4 h-4"/>
                Print
              </button>
            </div>

            <button onClick={() => setSelectedQR(null)} className="w-full mt-4 py-2 text-sm text-center text-cream/40 hover:text-cream transition-colors">
              Close
            </button>
          </motion.div>
        </motion.div>)}
    </div>);
};
export default AdminQRCodes;
