import React from "react";
import { motion } from "framer-motion";
import {
  Download,
  Package,
  Smartphone,
  Monitor,
  HardDrive,
} from "lucide-react";

function Support() {
  const downloads = [
    {
      category: "Logiciel LOGICOM version DEMO",
      icon: <Package size={64} />,
      items: [
        {
          name: "Télécharger DEMO",
          file: "/downloads/Logicom-Version-demo.zip",
          size: "250 MB",
        },
      ],
    },
    {
      category: "Outils d'Installation LOGICOM",
      icon: <HardDrive size={64} />,
      items: [
        {
          name: "Dossier 2.5_Setup",
          file: "/downloads/Logicom-Dossier-2.5-Setup.zip",
          size: "15 MB",
        },
        {
          name: "Firebird 2.5.4",
          file: "/downloads/Firebird-2.5.4.26856_0_Win32.zip",
          size: "8 MB",
        },
        {
          name: "Firebird ODBC",
          file: "/downloads/Firebird_ODBC_1.2.0.69-Win32.zip",
          size: "2 MB",
        },
        { name: "IBManager Lite", file: "/downloads/ibmanager.exe", size: "5 MB" },
        { name: "Dernière MAJ", file: "/downloads/update.exe", size: "12 MB" },
      ],
    },
    {
      category: "Outils d'Installation App. Android",
      icon: <Smartphone size={64} />,
      items: [
        { name: "API-2.1-Setup X64", file: "/downloads/api-x64.apk", size: "45 MB" },
        { name: "API-2.1-Setup X32", file: "/downloads/api-x32.apk", size: "42 MB" },
        { name: "MAJ 2.24.10 X64", file: "/downloads/maj-x64.apk", size: "38 MB" },
        { name: "MAJ 2.24.0 X32", file: "/downloads/maj-x32.apk", size: "36 MB" },
        { name: "MAJ 2.3.1.23 X64", file: "/downloads/maj2-x64.apk", size: "40 MB" },
        { name: "Outils WIN 7 X64", file: "/downloads/win7-x64.exe", size: "8 MB" },
        { name: "Outils WIN 7 X32", file: "/downloads/win7-x32.exe", size: "7 MB" },
      ],
    },
    {
      category: "Outils d'accès à distance",
      icon: <Monitor size={64} />,
      items: [
        {
          name: "TeamViewer",
          file: "https://download.teamviewer.com/download/TeamViewer_Setup.exe",
          size: "18 MB",
          external: true,
        },
        { 
          name: "AnyDesk", 
          file: "https://anydesk.com/en/downloads/windows", 
          size: "3 MB", 
          external: true 
        },
      ],
    },
    {
      category: "Outils d'Installation TSPLus",
      icon: <Package size={64} />,
      items: [
        { name: "TsplusSetup 16.40", file: "/downloads/tsplus-setup.exe", size: "125 MB" },
        { name: "TSPLus Update", file: "/downloads/tsplus-update.exe", size: "45 MB" },
        { name: "Connection Client", file: "/downloads/client.exe", size: "12 MB" },
        { name: "Java 8u381 x64", file: "/downloads/java-x64.exe", size: "95 MB" },
        { name: "Java 8u381 x32", file: "/downloads/java-x32.exe", size: "88 MB" },
        { name: "NO-IP Setup", file: "/downloads/noip-setup.exe", size: "2 MB" },
        { name: "DYNU Setup", file: "/downloads/dynu-setup.exe", size: "3 MB" },
        { name: "SITE NO-IP", file: "https://www.noip.com", size: "Link", external: true },
        { name: "SITE DYNU", file: "https://www.dynu.com", size: "Link", external: true },
      ],
    },
    {
      category: "Téléchargement des pilotes",
      icon: <Download size={64} />,
      items: [
        { name: "Driver TSC", file: "/downloads/driver-tsc.exe", size: "25 MB" },
        { name: "Driver PRP 300", file: "/downloads/driver-prp.exe", size: "18 MB" },
        { name: "Driver Smart S58", file: "/downloads/driver-smart.exe", size: "22 MB" },
        { name: "Tivoli C4141", file: "/downloads/tivoli.exe", size: "15 MB" },
        { name: "XPRINTER LABEL", file: "/downloads/xprinter-label.exe", size: "12 MB" },
        { name: "XPRINTER TICKET", file: "/downloads/xprinter-ticket.exe", size: "10 MB" },
      ],
    },
  ];

  return (
    <div className="min-h-screen pt-32 px-6 pb-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent">
              Support & Téléchargements
            </span>
          </h1>
          <p className="text-xl text-gray-400">
            Tous les outils nécessaires pour vos logiciels
          </p>
        </motion.div>

        <div className="space-y-16">
          {downloads.map((section, index) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center gap-6 mb-8">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-white">
                  {section.icon}
                </div>
                <h2 className="text-3xl font-bold">{section.category}</h2>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {section.items.map((item, i) => (
                  <motion.a
                    key={i}
                    href={item.file}
                    download={item.name}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 10, scale: 1.02 }}
                    className="px-6 py-4 bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-xl flex items-center justify-between group hover:border-primary-500/50 transition-all cursor-pointer no-underline"
                  >
                    <div className="text-left">
                      <div className="font-semibold mb-1 text-white">
                        {item.name}
                      </div>
                      <div className="text-sm text-gray-400">{item.size}</div>
                    </div>
                    <Download
                      className="text-primary-500 group-hover:scale-110 transition-transform"
                      size={24}
                    />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Support;