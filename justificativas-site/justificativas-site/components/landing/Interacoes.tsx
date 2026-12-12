'use client';

import { useEffect, useState } from 'react';

/** Topo: borda ao rolar, menu no celular e caixa "Entrar" (colaborador pelo apelido da empresa ou gestão) */
export function TopoInterativo({ empresaPadrao, sistema }: { empresaPadrao: string | null; sistema: string }) {
  const [menu, setMenu] = useState(false);
  const [entrar, setEntrar] = useState(false);
  const [apelido, setApelido] = useState('');
  useEffect(() => {
    const topo = document.querySelector('.lp-topo');
    const f = () => topo?.classList.toggle('rolou', window.scrollY > 8);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => {
    document.querySelector('.lp-menu')?.classList.toggle('aberto', menu);
  }, [menu]);
  useEffect(() => {
    const fechar = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.lp-entrar')) setEntrar(false);
      if ((e.target as HTMLElement).closest('.lp-menu a')) setMenu(false);
    };
    document.addEventListener('click', fechar);
    return () => document.removeEventListener('click', fechar);
  }, []);
  return (
    <>
      <div className="lp-entrar">
        <button type="button" aria-expanded={entrar} onClick={() => setEntrar(!entrar)}>Entrar</button>
        {entrar && (
          <div className="caixa">
            {empresaPadrao ? (
              <a className="lp-btn cont peq" href={`${sistema}/e/${empresaPadrao}`}>Sou colaborador</a>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); const a = apelido.trim().toLowerCase().replace(/[^a-z0-9-]/g, ''); if (a) window.location.href = `${sistema}/e/${a}`; }} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <label>Sou colaborador: apelido da empresa (está no link que você recebeu)
                  <input value={apelido} onChange={(e) => setApelido(e.target.value)} placeholder="ex.: minha-empresa" autoCapitalize="none" />
                </label>
                <button className="lp-btn cont peq" type="submit">Entrar com crachá e PIN</button>
              </form>
            )}
            <hr />
            <a className="lp-btn prim peq" href={`${sistema}/painel`}>Sou da gestão / RH</a>
          </div>
        )}
      </div>
      <button className="lp-hamb" type="button" aria-label="Abrir menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><span /><span /><span /></button>
    </>
  );
}

/** Revela as seções ao rolar (sem JS, tudo aparece normalmente) */
export function Revelar() {
  useEffect(() => {
    const raiz = document.querySelector('.lp');
    if (!raiz || !('IntersectionObserver' in window)) return;
    raiz.classList.add('anima');
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    raiz.querySelectorAll('.rv').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
