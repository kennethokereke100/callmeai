"use client";
import { useState, useRef, useEffect } from "react";
import { countries } from "country-codes-flags-phone-codes";
import IMask from "imask";

interface PhoneNumberInputProps {
  placeholder?: string;
  className?: string;
  onPhoneChange?: (phoneNumber: string, countryCode: string) => void;
}

export default function PhoneNumberInput({ 
  placeholder = "Enter phone number", 
  className = "",
  onPhoneChange 
}: PhoneNumberInputProps) {
  const [selectedCountry, setSelectedCountry] = useState(countries[0]); // Default to first country
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredCountries, setFilteredCountries] = useState(countries);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const maskRef = useRef<any>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Initialize IMask for phone number formatting
  useEffect(() => {
    if (phoneInputRef.current) {
      maskRef.current = IMask(phoneInputRef.current, {
        mask: '(000) 000-0000',
        lazy: false,
        placeholderChar: '_',
      });

      maskRef.current.on('accept', () => {
        const value = maskRef.current.unmaskedValue;
        setPhoneNumber(value);
        if (onPhoneChange) {
          onPhoneChange(value, selectedCountry.dialCode);
        }
      });
    }

    return () => {
      if (maskRef.current) {
        maskRef.current.destroy();
      }
    };
  }, [selectedCountry.dialCode, onPhoneChange]);

  // Filter countries based on search query
  useEffect(() => {
    if (searchQuery.length >= 2) {
      const filtered = countries.filter(country => 
        country.name.toLowerCase().startsWith(searchQuery.toLowerCase())
      );
      setFilteredCountries(filtered);
    } else {
      setFilteredCountries(countries);
    }
  }, [searchQuery]);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isDropdownOpen && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  }, [isDropdownOpen]);

  // Handle keyboard events and prevent body scroll when bottom sheet is open
  useEffect(() => {
    if (isDropdownOpen) {
      // Prevent body scroll on mobile when bottom sheet is open
      document.body.style.overflow = 'hidden';
      
      // Handle escape key
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setIsDropdownOpen(false);
        }
      };
      
      // Handle click outside for desktop dropdown
      const handleClickOutside = (e: MouseEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
          setIsDropdownOpen(false);
        }
      };
      
      // Handle keyboard height changes on mobile
      const handleResize = () => {
        const currentViewportHeight = window.visualViewport?.height || window.innerHeight;
        const heightDifference = window.innerHeight - currentViewportHeight;
        setKeyboardHeight(Math.max(0, heightDifference));
      };
      
      // Handle visual viewport changes (better for mobile keyboards)
      const handleVisualViewportChange = () => {
        if (window.visualViewport) {
          const heightDifference = window.innerHeight - window.visualViewport.height;
          setKeyboardHeight(Math.max(0, heightDifference));
        }
      };
      
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('mousedown', handleClickOutside);
      window.addEventListener('resize', handleResize);
      
      // Use visual viewport API if available (better for mobile)
      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', handleVisualViewportChange);
      }
      
      return () => {
        document.body.style.overflow = 'unset';
        document.removeEventListener('keydown', handleEscape);
        document.removeEventListener('mousedown', handleClickOutside);
        window.removeEventListener('resize', handleResize);
        if (window.visualViewport) {
          window.visualViewport.removeEventListener('resize', handleVisualViewportChange);
        }
        setKeyboardHeight(0);
      };
    }
  }, [isDropdownOpen]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleCountrySelect = (country: any) => {
    setSelectedCountry(country);
    setIsDropdownOpen(false);
    setSearchQuery("");
    setFilteredCountries(countries);
    if (onPhoneChange) {
      onPhoneChange(phoneNumber, country.dialCode);
    }
  };

  const handleDropdownToggle = () => {
    setIsDropdownOpen(!isDropdownOpen);
    if (!isDropdownOpen) {
      setSearchQuery("");
      setFilteredCountries(countries);
    }
  };

  const handlePhoneInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only allow numbers
    const value = e.target.value.replace(/\D/g, '');
    if (maskRef.current) {
      maskRef.current.unmaskedValue = value;
    }
  };

  return (
    <div className="flex w-full">
      {/* Country Code Dropdown */}
      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={handleDropdownToggle}
          className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-l-md bg-white text-black focus:border-black focus:ring-black focus:outline-none focus:ring-1 min-w-[80px] sm:min-w-[120px] text-xs sm:text-sm"
        >
          <span className="text-sm sm:text-lg">{selectedCountry.flag}</span>
          <span className="text-xs sm:text-sm font-medium">{selectedCountry.dialCode}</span>
          <svg
            className={`w-3 h-3 sm:w-4 sm:h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Dropdown Menu - Desktop */}
        {isDropdownOpen && (
          <div className="hidden lg:block absolute top-full left-0 z-50 w-72 sm:w-80 max-h-60 overflow-hidden bg-white border border-gray-300 rounded-md shadow-lg mt-1">
            {/* Search Input */}
            <div className="p-3 border-b border-gray-200">
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search countries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 text-base border border-gray-300 rounded-md focus:border-black focus:ring-black focus:outline-none focus:ring-1"
                style={{ fontSize: '16px' }}
              />
            </div>
            
            {/* Countries List */}
            <div className="max-h-48 overflow-y-auto">
              {filteredCountries.length > 0 ? (
                filteredCountries.map((country, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleCountrySelect(country)}
                    className="w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none"
                  >
                    <span className="text-lg">{country.flag}</span>
                    <span className="flex-1 text-sm text-gray-700">{country.name}</span>
                    <span className="text-sm font-medium text-gray-500">{country.dialCode}</span>
                  </button>
                ))
              ) : (
                <div className="px-4 py-3 text-sm text-gray-500 text-center">
                  No countries found
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom Sheet - Mobile/Tablet */}
        {isDropdownOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex items-end justify-center">
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-black/75"
              onClick={() => setIsDropdownOpen(false)}
            />
            
            {/* Bottom Sheet */}
            <div 
              className="relative w-full bg-white rounded-t-xl shadow-xl transform transition-transform duration-300 ease-out flex flex-col"
              style={{
                height: keyboardHeight > 0 
                  ? `calc(100vh - ${keyboardHeight}px - 20px)` 
                  : '80vh',
                maxHeight: keyboardHeight > 0 
                  ? `calc(100vh - ${keyboardHeight}px - 20px)` 
                  : '80vh',
                marginBottom: keyboardHeight > 0 ? '10px' : '0px'
              }}
            >
              {/* Handle */}
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-12 h-1 bg-gray-300 rounded-full"></div>
              </div>
              
              {/* Header */}
              <div className="px-4 pb-3 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Select Country</h3>
              </div>
              
              {/* Search Input */}
              <div className="p-4 border-b border-gray-200">
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search countries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-3 py-2 text-base border border-gray-300 rounded-md focus:border-black focus:ring-black focus:outline-none focus:ring-1"
                  style={{ fontSize: '16px' }}
                />
              </div>
              
              {/* Countries List */}
              <div 
                className="flex-1 overflow-y-auto min-h-0"
                style={{
                  height: keyboardHeight > 0 
                    ? `calc(100vh - ${keyboardHeight}px - 200px)` 
                    : 'calc(80vh - 200px)',
                  maxHeight: keyboardHeight > 0 
                    ? `calc(100vh - ${keyboardHeight}px - 200px)` 
                    : 'calc(80vh - 200px)'
                }}
              >
                {filteredCountries.length > 0 ? (
                  filteredCountries.map((country, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleCountrySelect(country)}
                      className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none border-b border-gray-100 last:border-b-0"
                    >
                      <span className="text-lg">{country.flag}</span>
                      <span className="flex-1 text-sm text-gray-700">{country.name}</span>
                      <span className="text-sm font-medium text-gray-500">{country.dialCode}</span>
                    </button>
                  ))
                ) : (
                  <div className="px-4 py-6 text-sm text-gray-500 text-center flex items-center justify-center h-full">
                    No countries found
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Phone Number Input */}
      <input
        ref={phoneInputRef}
        type="text"
        placeholder={placeholder}
        onChange={handlePhoneInputChange}
        className={`px-2 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-r-md bg-white text-black placeholder:text-black/60 focus:border-black focus:ring-black focus:outline-none focus:ring-1 border-l-0 text-sm sm:text-base ${className || 'flex-1'}`}
      />
    </div>
  );
}
