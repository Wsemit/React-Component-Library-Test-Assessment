import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './SidebarMenu.module.css';

type MenuItem = {
  label: string;
  children?: MenuItem[];
};

type SidebarMenuProps = {
  isOpen: boolean;
  items: MenuItem[];
  onClose: () => void;
};

export const SidebarMenu: React.FC<SidebarMenuProps> = ({ isOpen, items, onClose }) => {
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const toggleIndex = (index: number) => {
    setOpenIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <>
      {isOpen && <div className={styles.overlay} onClick={onClose} />}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.sidebar}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
          >
            <nav className={styles.menu}>
              {items.map((item, index) => (
                <div key={index} className={styles.menuItem}>
                  <div className={styles.label} onClick={() => toggleIndex(index)}>
                    {item.label}
                  </div>
                  {item.children && openIndexes.includes(index) && (
                    <div className={styles.submenu}>
                      {item.children.map((sub, subIdx) => (
                        <div key={subIdx} className={styles.subItem}>
                          {sub.label}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};