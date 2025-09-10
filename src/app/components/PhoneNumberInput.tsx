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
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const maskRef = useRef<any>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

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
      <div className="relative">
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

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div className="absolute top-full left-0 z-50 w-72 sm:w-80 max-h-60 overflow-hidden bg-white border border-gray-300 rounded-md shadow-lg mt-1">
            {/* Search Input */}
            <div className="p-3 border-b border-gray-200">
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search countries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:border-black focus:ring-black focus:outline-none focus:ring-1"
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
