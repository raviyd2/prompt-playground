from typing import Any, Dict, Optional
import time

class SimpleCache:
    """A simple in-memory cache with TTL support."""
    
    def __init__(self):
        self._cache: Dict[str, Dict[str, Any]] = {}
    
    def set(self, key: str, value: Any, ttl: int = 300) -> None:
        """Set a value in the cache with a TTL in seconds.
        
        Args:
            key: Cache key
            value: Value to cache
            ttl: Time to live in seconds (default: 5 minutes)
        """
        self._cache[key] = {
            "value": value,
            "expires": time.time() + ttl
        }
    
    def get(self, key: str) -> Optional[Any]:
        """Get a value from the cache.
        
        Args:
            key: Cache key
            
        Returns:
            Cached value or None if not found or expired
        """
        if key not in self._cache:
            return None
            
        item = self._cache[key]
        if time.time() > item["expires"]:
            # Expired, remove from cache
            del self._cache[key]
            return None
            
        return item["value"]
    
    def delete(self, key: str) -> bool:
        """Delete a value from the cache.
        
        Args:
            key: Cache key
            
        Returns:
            True if key was deleted, False if not found
        """
        if key in self._cache:
            del self._cache[key]
            return True
        return False
    
    def clear(self) -> None:
        """Clear all cached values."""
        self._cache.clear()

# Global cache instance
cache = SimpleCache()