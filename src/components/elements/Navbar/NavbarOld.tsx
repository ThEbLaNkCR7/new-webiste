import { Input } from '@/components/ui/input';
import { useSearch } from '@/hooks/useSearch';
import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import MyLiveSearch from '../SearchTest/MyLiveSearchBox';
import { products } from '@/containers/Products/ProductsArray';
import ResponsiveTitle from '@/components/ResponsiveTitle';
import { motion } from 'framer-motion';

function NavbarOld() {
  const searchContext = useSearch();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [results, setResults] = useState<(typeof products)[number][]>();
  const [selectedProduct, setSelectedProduct] = useState<(typeof products)[number]>();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [scrollY, setScrollY] = useState(0); // ✅ For scroll tracking

  const handleChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const { value } = e.target;
    const trimmedValue = value.trim().toLowerCase();
    if (!trimmedValue) return setResults([]);
    const filteredValue = products.filter((product) =>
      product.cardTitle.toLowerCase().includes(trimmedValue)
    );
    setResults(filteredValue);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  // ✅ Scroll effect
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const listItemVariants = {
    hidden: { opacity: 0, y: 5 },
    visible: { opacity: 1, y: 0 },
  };

  const routesMobile = ['/', '/about', '/products', '/services',   '/projects', '/gallery','/contact',];
  const labelsMobile = ['Home', 'About Us', 'Products', 'Services',  'Our Projects', 'Gallery','Contact Us', ];

  const routesDesktop = ['/', '/about', '/services', '/products',  '/projects','/gallery','/contact', ];
  const labelsDesktop = ['Home', 'About Us', 'Services', 'Products', 'Our Projects', 'Gallery', 'Contact Us', ];

  return (
    <nav id='navbar' className='z-40 fixed w-[100%] text-white pb-20'>
      <div className='navbar bg-custom-darkblue'>
        <div className='navbar-start'>
          {/* Dropdown */}
          <div className='dropdown dropdown-hover'>
            <div
              role='button'
              className='btn btn-ghost lg:hidden hover:btn-white hover:bg-custom-secolor'
              onClick={toggleDropdown}
            >
              <svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='white'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' stroke='white' d='M4 6h16M4 12h8m-8 6h16' />
              </svg>
            </div>
            <ul
              className={`menu menu-sm dropdown-content p-2 z-[2] shadow bg-custom-darkblue group rounded-lg w-60 ${
                isDropdownOpen ? 'block' : 'hidden'
              } px-2`}
            >
              {routesMobile.map((path, i) => (
                <motion.li
                  key={path}
                  variants={listItemVariants}
                  initial='hidden'
                  animate='visible'
                  transition={{ duration: 0.3, delay: 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <NavLink
                    to={path}
                    className={({ isActive }) =>
                      `hover:text-white hover:bg-custom-hov px-3 py-1 rounded-lg ${
                        isActive ? 'bg-[#44b388] text-white shadow-none' : ''
                      }`
                    }
                  >
                    {labelsMobile[i]}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className='flex items-center'>
            <figure>
              <img
                src="/src/assets/images/logo.svg"
                alt="logo"
                className="hidden lg:block w-[clamp(100px,20vw,200px)] h-[70px] object-contain "
              />
            </figure>
            <NavLink to=''>
              <ResponsiveTitle className='btn btn-ghost group leading-tight text-white whitespace-nowrap   '>
                Sheel <span className='hidden lg:inline group-hover:text-custom-hov '>Waterproofing</span>
              </ResponsiveTitle>
            </NavLink>
          </div>
        </div>

        {/* Large screen navbar */}
        
        <div className='navbar-center hidden lg:flex z-50'>
          <motion.ul
            className='menu menu-horizontal gap-1'
            initial='hidden'
            animate='visible'
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.07 } },
            }}
          >
            {routesDesktop.map((path, i) => (
              <motion.li
                key={path}
                variants={listItemVariants}
                onHoverStart={() => setHoveredIndex(i)}
                onHoverEnd={() => setHoveredIndex(null)}
                animate={
                  hoveredIndex === null
                    ? { scale: 1, opacity: 1 }
                    : hoveredIndex === i
                    ? { scale: 1.1, opacity: 1 }
                    : { scale: 0.95, opacity: 0.8 }
                }
                transition={{ type: 'spring' as const, stiffness: 300, damping: 20 }}
              >

              <NavLink
                to={path}
                className={({ isActive }) => {
                  const base = 'relative px-3 lg:px-4 py-1 rounded-lg transition-all duration-200';
                  const active = 'bg-[#44b388] text-white';
                  const hoverStyle = 'hover:bg-custom-hov hover:text-white hover:shadow-lg';

                  const isHovered = hoveredIndex === i;
                  const isHoveredOther = hoveredIndex !== null && hoveredIndex !== i;
                  const shouldFadeActive = isActive && !isHovered && scrollY > 20;
                  const scaleStyle = isActive && isHoveredOther ? 'scale-[0.97]' : '';

                  return `${base} ${isActive ? active : ''} ${
                    !isActive ? 'hover:shadow-lg' : 'shadow-none'
                  } ${shouldFadeActive ? 'opacity-50' : 'opacity-100'} ${scaleStyle} ${hoverStyle}`;
                }}
              >
                <span className='relative z-10 font-white'>
                  {labelsDesktop[i]}
                  <motion.span
                    className='absolute bottom-0 left-0 w-full h-[1px] bg-white origin-left'
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: hoveredIndex === i ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' as const }}
                    style={{ transformOrigin: 'left', display: 'block' }}
                  />
                </span>
              </NavLink>

              </motion.li>
            ))}
          </motion.ul>
        </div>

        <div className='navbar-end flex gap-12'>
          <MyLiveSearch
            results={results}
            value={selectedProduct?.cardTitle}
            renderItem={(item) => <p>{item.cardTitle}</p>}
            onChange={handleChange}
            onSelect={(item) => setSelectedProduct(item)}
          />
        </div>
      </div>
    </nav>
  );
}

export default NavbarOld;
