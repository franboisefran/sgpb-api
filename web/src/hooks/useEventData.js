import { useEffect, useState } from 'react';
import { FALLBACK_EVENT, SITE_CONFIG } from '../config/site';

export function useEventData() {
  const [event, setEvent] = useState(FALLBACK_EVENT);
  const [progress, setProgress] = useState(null);
  const [products, setProducts] = useState([]);
  const [apiStatus, setApiStatus] = useState('loading'); // loading | live | fallback

  useEffect(() => {
    let active = true;

    async function fetchAll() {
      try {
        const eventRes = await fetch(`${SITE_CONFIG.apiBaseUrl}/events/active`);
        if (!eventRes.ok) throw new Error('Event endpoint unavailable');
        const activeEvent = await eventRes.json();

        if (!active) return;
        const resolvedEvent = activeEvent?.id ? { ...FALLBACK_EVENT, ...activeEvent } : FALLBACK_EVENT;
        setEvent(resolvedEvent);

        const [progressRes, productsRes] = await Promise.allSettled([
          fetch(`${SITE_CONFIG.apiBaseUrl}/events/${resolvedEvent.id}/progress`),
          fetch(`${SITE_CONFIG.apiBaseUrl}/events/${resolvedEvent.id}/products`),
        ]);

        if (!active) return;

        if (progressRes.status === 'fulfilled' && progressRes.value.ok) {
          setProgress(await progressRes.value.json());
        }

        if (productsRes.status === 'fulfilled' && productsRes.value.ok) {
          const data = await productsRes.value.json();
          if (Array.isArray(data)) setProducts(data);
        }

        setApiStatus('live');
      } catch {
        if (active) setApiStatus('fallback');
      }
    }

    fetchAll();
    return () => {
      active = false;
    };
  }, []);

  return { event, progress, products, apiStatus };
}

export function formatDateLong(dateStr) {
  if (!dateStr) return 'Sábado, 28 de novembro de 2026';
  const [year, month, day] = dateStr.split('-').map(Number);
  const formatted = new Date(year, month - 1, day).toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function formatDateShort(dateStr) {
  if (!dateStr) return '28 de novembro';
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
  });
}

export function formatPickupWindow(startIso, endIso) {
  if (!startIso || !endIso) return '11h30 às 14h30';
  const fmt = (iso) => (iso.split('T')[1]?.slice(0, 5) || '').replace(':', 'h');
  return `${fmt(startIso)} às ${fmt(endIso)}`;
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(value || 0));
}

export function getWhatsappDigits(raw) {
  const digits = (raw || '4834622080').replace(/\D/g, '');
  return digits.startsWith('55') ? digits : `55${digits}`;
}
