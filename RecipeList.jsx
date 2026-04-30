import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Utensils, Home, BookOpen, PlusSquare, User, LogOut, Menu, X, Search } from 'lucide-react';
import api from '../services/api';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    
    // Autocomplete State
    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/recipes?search=${encodeURIComponent(searchQuery)}`);
            setShowSuggestions(false);
            setSearchQuery('');
        }
    };

    const handleInputChange = async (e) => {
        const val = e.target.value;
        setSearchQuery(val);
        if (val.trim().length > 1) {
            try {
                const { data } = await api.get(`/recipes/autocomplete?q=${encodeURIComponent(val)}`);
                setSuggestions(data);
                setShowSuggestions(true);
            } catch (err) {
                console.error("Autocomplete error", err);
            }
        } else {
            setShowSuggestions(false);
        }
    };

    const selectSuggestion = (recipe) => {
        setSearchQuery('');
        setShowSuggestions(false);
        navigate(`/recipes?search=${encodeURIComponent(recipe.title)}`);
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null; // Don't show navbar if not logged in

    const NavLinks = () => (
        <>
            <Link to="/" className="flex items-center space-x-1 hover:text-orange-200 transition">
                <Home size={18} /> <span>Home</span>
            </Link>
            <Link to="/recipes" className="flex items-center space-x-1 hover:text-orange-200 transition">
                <BookOpen size={18} /> <span>Recipes</span>
            </Link>
            <Link to="/create-recipe" className="flex items-center space-x-1 hover:text-orange-200 transition">
                <PlusSquare size={18} /> <span>Create</span>
            </Link>
            <Link to="/kitchen" className="flex items-center space-x-1 hover:text-orange-200 transition">
                <User size={18} /> <span>My Kitchen</span>
            </Link>
            <Link to="/community" className="flex items-center space-x-1 hover:text-orange-200 transition">
                <Utensils size={18} /> <span>Community</span>
            </Link>
            <button onClick={handleLogout} className="flex items-center space-x-1 hover:text-red-200 transition bg-orange-700 px-3 py-1 rounded-md">
                <LogOut size={18} /> <span>Logout</span>
            </button>
        </>
    );

    return (
        <nav className="bg-orange-500 text-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-2 text-2xl font-bold tracking-tighter">
                            <Utensils className="h-8 w-8 text-white" />
                            <span>Culina</span>
                        </Link>
                    </div>
                    
                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-6">
                        <div className="relative">
                            <form onSubmit={handleSearch} className="flex items-center bg-orange-600 rounded-full px-3 py-1 focus-within:bg-orange-700 transition">
                                <Search size={16} className="text-orange-200" />
                                <input 
                                    type="text" 
                                    placeholder="Search..." 
                                    className="bg-transparent text-white placeholder-orange-300 text-sm px-2 py-1 outline-none w-32 focus:w-48 transition-all"
                                    value={searchQuery}
                                    onChange={handleInputChange}
                                    onFocus={() => searchQuery.length > 1 && setShowSuggestions(true)}
                                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                                />
                            </form>
                            {/* Autocomplete Dropdown */}
                            {showSuggestions && suggestions.length > 0 && (
                                <div className="absolute top-full left-0 right-0 md:w-64 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 max-h-80 overflow-y-auto">
                                    {suggestions.map(recipe => (
                                        <div 
                                            key={recipe.id}
                                            onClick={() => selectSuggestion(recipe)}
                                            className="p-2 hover:bg-orange-50 cursor-pointer border-b border-gray-100 last:border-0 flex items-center gap-3 transition-colors"
                                        >
                                            <img src={recipe.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&q=80'} alt={recipe.title} className="w-10 h-10 object-cover rounded shadow-sm" />
                                            <div>
                                                <div className="text-gray-800 text-sm font-bold truncate max-w-[150px]">{recipe.title}</div>
                                                <div className="text-[10px] text-orange-600 font-bold uppercase tracking-wider">{recipe.cuisine || 'Recipe'}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        <NavLinks />
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-orange-200 focus:outline-none">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-orange-600 px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col gap-3 pb-4">
                    <NavLinks />
                </div>
            )}
        </nav>
    );
};

export default Navbar;
