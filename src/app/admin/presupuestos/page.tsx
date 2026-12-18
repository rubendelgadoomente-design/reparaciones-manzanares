'use client';
import React, { useState, useRef, useEffect } from 'react';
import * as mammoth from 'mammoth';

export default function PresupuestosPage() {
  const [emisor, setEmisor] = useState({
    nombre: 'CRM PROYECTOS INTEGRALES',
    subtitulo: 'MANZANARES EL REAL - 28410',
    nif: '',
    telefono: '91 853 07 53 / 629 07 06 80',
    web: 'www.crm-reformas.es.tl | pyt_miguel@yahoo.es'
  });

  const [cliente, setCliente] = useState({
    nombre: '',
    localidad: '',
    fecha: new Date().toLocaleDateString('es-ES')
  });

  const [partidas, setPartidas] = useState([
    { descripcion: '', precio: 0 }
  ]);

  const [notas, setNotas] = useState(
`CONDICIONES DEL PRESUPUESTO:
- Forma de pago: 50% comienzo de la obra, 50% fin de obra.
- Validez de este presupuesto: 30 días.`
  );

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Los navegadores que se abren dentro de WhatsApp, Facebook, Instagram, Telegram...
  // no dejan imprimir ni guardar en PDF: el botón no hace nada. Lo detectamos para avisar.
  const [navegadorInterno, setNavegadorInterno] = useState(false);
  useEffect(() => {
    const ua = navigator.userAgent || '';
    setNavegadorInterno(/FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Telegram|Line\/|; wv\)/i.test(ua) || typeof window.print !== 'function');
  }, []);

  // Guarda una copia en el registro (/admin/presupuestos/historial). Nunca bloquea al usuario.
  const registrar = (tipo: 'importar_word' | 'generar_pdf', data: object) => {
    fetch('/api/presupuestos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tipo, data }),
      keepalive: true
    }).catch(() => {});
  };

  const procesarWord = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      const text = result.value;
      registrar('importar_word', { archivo: file.name, texto: text.slice(0, 100000) });

      // Lógica de parseo
      const lineas = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
      
      const nuevasPartidas: { descripcion: string; precio: number }[] = [];
      let bufferDescripcion = '';
      let nuevasNotas = '';

      for (let i = 0; i < lineas.length; i++) {
        const linea = lineas[i];
        
        // Detección de notas (líneas con asteriscos que no sean de 'total')
        if ((linea.startsWith('***') || linea.startsWith('**') || linea.startsWith('*')) && !linea.match(/total/i)) {
          nuevasNotas += linea + '\n';
          continue;
        }

        // Buscar precio: ej "PRECIO -> 320" o "TOTAL IMPORTE PARTIDA SOLADO: 1560,00€"
        // También puede venir como "TOTAL IMPORTE PARTIDA: 700€"
        const regexPrecio = /(?:PRECIO\s*[→>-]|TOTAL IMPORTE PARTIDA.*?[:]?)\s*([\d.,]+)/i;
        const match = linea.match(regexPrecio);

        if (match) {
          // Extraer número: quitamos puntos de miles y cambiamos coma por punto decimal
          let numStr = match[1].replace(/\./g, '').replace(',', '.');
          const precio = parseFloat(numStr) || 0;
          
          if (bufferDescripcion.trim().length > 0) {
             nuevasPartidas.push({
               descripcion: bufferDescripcion.trim(),
               precio: precio
             });
          }
          bufferDescripcion = ''; // Reset
        } else {
          // Filtrar basura como "Página 1 de 2" o encabezados
          if (linea.match(/Página \d de/i) || linea.match(/PRESUPUESTO/i) || linea.match(/CRM PROYECTOS/i) || linea.match(/MANZANARES EL REAL/i)) {
            continue;
          }
          
          // Guardar el cliente potencial de las primeras líneas
          if (i < 10 && linea.match(/^[A-Z\s]+$/) && linea.length > 3 && !linea.match(/PARTIDA/i)) {
             // Es posible que sea el nombre del cliente o ubicación
             // No lo añadimos a la descripción de partida, lo ponemos en cliente si está vacío
             setCliente(prev => ({ ...prev, nombre: prev.nombre ? prev.nombre + ' - ' + linea : linea }));
             continue;
          }

          bufferDescripcion += linea + '\n';
        }
      }

      if (nuevasPartidas.length > 0) {
        setPartidas(nuevasPartidas);
        if (nuevasNotas) {
           setNotas(prev => prev + '\n\nNOTAS IMPORTADAS:\n' + nuevasNotas);
        }
        alert('Word importado correctamente. Revisa que las partidas estén bien.');
      } else {
        alert('No se encontraron precios. Asegúrate de que el Word tenga "PRECIO → X" o "TOTAL IMPORTE PARTIDA: X".');
      }

    } catch (err) {
      console.error(err);
      alert('Error al leer el archivo Word.');
    }
    
    // Reset file input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const agregarPartida = () => setPartidas([...partidas, { descripcion: '', precio: 0 }]);
  const actualizarPartida = (index: number, campo: string, valor: string | number) => {
    const nuevasPartidas = [...partidas];
    nuevasPartidas[index] = { ...nuevasPartidas[index], [campo]: valor };
    setPartidas(nuevasPartidas);
  };
  const eliminarPartida = (index: number) => {
    setPartidas(partidas.filter((_, i) => i !== index));
  };

  const handlePrint = () => {
    registrar('generar_pdf', { emisor, cliente, partidas, notas, subtotal, iva, total });
    if (navegadorInterno) {
      alert('Este navegador (el de dentro de WhatsApp, Facebook, Instagram...) no permite crear PDF.\n\nToca el menú (⋮ o ···) y elige "Abrir en Chrome" o "Abrir en Safari", y vuelve a pulsar "Generar PDF".');
    }
    try { window.print(); } catch { /* sin impresión disponible: ya se ha avisado */ }
  };

  const subtotal = partidas.reduce((acc, part) => acc + (Number(part.precio) || 0), 0);
  const iva = subtotal * 0.21;
  const total = subtotal + iva;

  const renderLogo = (nombre: string) => {
    if (nombre.toUpperCase().includes('REPARACIONES MANZANARES')) {
      return <><span style={{color: '#0f172a'}}>REPARACIONES</span> <span style={{color:'#f97316'}}>MANZANARES</span></>;
    }
    if (nombre.toUpperCase().includes('CRM')) {
      return <span style={{color: '#0f172a', letterSpacing: '2px'}}>{nombre.toUpperCase()}</span>;
    }
    return <span style={{color: '#0f172a'}}>{nombre.toUpperCase()}</span>;
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        /* HIDE GLOBAL ELEMENTS */
        nav, footer, .mobile-sticky-bar, .whatsapp-btn { display: none !important; }
        body { background-color: #f1f5f9; margin: 0; padding: 0 !important; overflow: hidden; font-family: 'Inter', system-ui, sans-serif; }
        
        * { box-sizing: border-box; }

        .app-container {
          display: flex;
          height: 100vh;
          width: 100vw;
        }

        .control-panel {
          width: 480px;
          background: white;
          box-shadow: 4px 0 15px rgba(0,0,0,0.05);
          z-index: 10;
          display: flex;
          flex-direction: column;
          height: 100vh;
        }

        .control-scroll {
          padding: 32px;
          overflow-y: auto;
          flex: 1;
          padding-bottom: 100px;
        }

        .header-title { font-size: 26px; font-weight: 900; color: #0f172a; margin: 0; letter-spacing: -0.5px; }
        .header-subtitle { font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 1px; margin: 4px 0 32px 0; }
        
        .section-box {
          background: #f8fafc;
          border: 1px solid #f1f5f9;
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 24px;
        }
        
        .section-title {
          font-size: 11px;
          font-weight: 800;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 16px;
        }

        .form-group { margin-bottom: 16px; }
        .form-label { display: block; font-size: 12px; font-weight: 600; color: #475569; margin-bottom: 6px; }
        .form-input { 
          width: 100%; padding: 12px 16px; border: 1px solid #e2e8f0; border-radius: 8px; 
          font-size: 14px; outline: none; transition: border 0.2s; font-family: inherit;
        }
        .form-input:focus { border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59,130,246,0.1); }
        
        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }

        .partida-item {
          display: flex; gap: 12px; background: white; padding: 16px; border-radius: 10px;
          border: 1px solid #e2e8f0; margin-bottom: 12px; position: relative;
        }
        .partida-desc { flex: 1; resize: none; border: none; outline: none; font-size: 14px; font-family: inherit; color: #334155; }
        .partida-price { width: 100px; text-align: right; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; font-weight: bold; font-family: inherit; font-size: 14px; }
        .btn-delete {
          position: absolute; top: -10px; right: -10px; background: white; border: 1px solid #fca5a5; 
          color: #ef4444; width: 26px; height: 26px; border-radius: 50%; cursor: pointer;
          font-weight: bold; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 4px rgba(0,0,0,0.05);
        }
        .btn-delete:hover { background: #ef4444; color: white; border-color: #ef4444; }
        
        .btn-add {
          width: 100%; padding: 14px; background: white; border: 2px dashed #cbd5e1; color: #64748b;
          font-weight: 600; border-radius: 10px; cursor: pointer; transition: all 0.2s; font-size: 14px;
        }
        .btn-add:hover { border-color: #3b82f6; color: #3b82f6; background: #eff6ff; }

        .print-btn-container {
          position: absolute; bottom: 0; left: 0; width: 480px; background: white; padding: 20px;
          border-top: 1px solid #f1f5f9; z-index: 20; box-shadow: 0 -4px 15px rgba(0,0,0,0.02);
        }
        .btn-print {
          width: 100%; background: #2563eb; color: white; padding: 16px; font-size: 16px; font-weight: bold;
          border: none; border-radius: 10px; cursor: pointer; box-shadow: 0 4px 12px rgba(37,99,235,0.2); transition: all 0.2s;
        }
        .btn-print:hover { background: #1d4ed8; transform: translateY(-1px); box-shadow: 0 6px 16px rgba(37,99,235,0.3); }
        .btn-print:active { transform: translateY(1px); }
        
        .btn-import {
          background: #8b5cf6; color: white; font-weight: bold; border: none;
          padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;
          display: inline-flex; align-items: center; gap: 6px; transition: 0.2s;
        }
        .btn-import:hover { background: #7c3aed; }

        .preview-panel {
          flex: 1;
          background-color: #e2e8f0;
          background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
          background-size: 20px 20px;
          overflow-y: auto;
          display: flex;
          justify-content: center;
          padding: 40px;
        }

        .a4-page {
          background: white;
          width: 210mm;
          min-height: 297mm;
          padding: 20mm;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          transform-origin: top;
        }

        .doc-header { display: flex; justify-content: space-between; border-bottom: 4px solid #0f172a; padding-bottom: 24px; margin-bottom: 32px; }
        .doc-title { font-size: 32px; font-weight: 900; color: #0f172a; margin: 0; text-transform: uppercase; letter-spacing: -1px; }
        .doc-subtitle { font-size: 11px; font-weight: 700; color: #64748b; letter-spacing: 1px; text-transform: uppercase; margin-top: 4px; }
        .doc-info { margin-top: 24px; font-size: 13px; color: #475569; line-height: 1.6; }
        .doc-info strong { color: #1e293b; }
        
        .client-box { background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 8px; min-width: 280px; text-align: left; }
        .client-box-title { font-size: 10px; font-weight: bold; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 12px 0; }
        .client-name { font-size: 16px; font-weight: bold; color: #1e293b; text-transform: uppercase; margin: 0 0 4px 0; }
        .client-loc { font-size: 14px; color: #475569; margin: 0; }
        .client-date { margin-top: 16px; padding-top: 16px; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; font-size: 13px; }

        .items-table { width: 100%; border-collapse: collapse; margin-bottom: 40px; }
        .items-table th { padding: 12px 8px; font-size: 11px; font-weight: bold; color: #64748b; text-transform: uppercase; border-bottom: 2px solid #0f172a; text-align: left; }
        .items-table td { padding: 16px 8px; font-size: 14px; color: #334155; border-bottom: 1px solid #f1f5f9; line-height: 1.5; white-space: pre-wrap; }
        
        .totals-box { width: 280px; margin-left: auto; }
        .total-row { display: flex; justify-content: space-between; padding: 10px 0; font-size: 14px; color: #475569; border-bottom: 1px solid #f1f5f9; }
        .total-final { display: flex; justify-content: space-between; padding-top: 16px; margin-top: 4px; font-size: 20px; font-weight: 900; color: #0f172a; border-top: 2px solid #0f172a; }

        .doc-notes { margin-top: 48px; font-size: 11px; color: #64748b; white-space: pre-wrap; line-height: 1.6; max-width: 80%; }
        
        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .app-container { flex-direction: column; overflow: auto; }
          .control-panel { width: 100%; height: auto; display: block; position: relative; }
          .print-btn-container { position: sticky; bottom: 0; width: 100%; }
          .preview-panel { display: none; /* Hide preview on mobile to save space */ }
        }

        /* PRINT STYLES */
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; overflow: auto !important; }
          .print-area { display: block !important; }
        }
      `}} />

      {/* VISTA EN PANTALLA */}
      <div className="app-container no-print">
        
        {/* PANEL IZQUIERDO */}
        <div className="control-panel">
          <div className="control-scroll">
            
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px'}}>
              <div>
                <h1 className="header-title">Presupuestos</h1>
                <p className="header-subtitle" style={{margin: 0}}>Generador PDF Automatizado</p>
              </div>
              <div>
                <input 
                  type="file" 
                  accept=".docx" 
                  ref={fileInputRef} 
                  style={{display: 'none'}} 
                  onChange={procesarWord}
                />
                <button 
                  className="btn-import" 
                  onClick={() => fileInputRef.current?.click()}
                  title="Selecciona un archivo Word (.docx) enviado por José"
                >
                  📄 Importar Word
                </button>
              </div>
            </div>

            <div className="section-box" style={{backgroundColor: '#eff6ff', borderColor: '#bfdbfe'}}>
              <div className="section-title" style={{color: '#3b82f6'}}>Datos del Emisor</div>
              <div className="form-group">
                <label className="form-label">Nombre de la Empresa / Autónomo</label>
                <input type="text" className="form-input" value={emisor.nombre} onChange={e => setEmisor({...emisor, nombre: e.target.value})} />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">NIF / CIF</label>
                  <input type="text" className="form-input" placeholder="Ej. B12345678" value={emisor.nif} onChange={e => setEmisor({...emisor, nif: e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Teléfono</label>
                  <input type="text" className="form-input" value={emisor.telefono} onChange={e => setEmisor({...emisor, telefono: e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Subtítulo (Opcional)</label>
                <input type="text" className="form-input" value={emisor.subtitulo} onChange={e => setEmisor({...emisor, subtitulo: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Web / Email</label>
                <input type="text" className="form-input" value={emisor.web} onChange={e => setEmisor({...emisor, web: e.target.value})} />
              </div>
            </div>

            <div className="section-box">
              <div className="section-title">Datos del Cliente</div>
              <div className="form-group">
                <label className="form-label">Nombre o Empresa</label>
                <input type="text" className="form-input" placeholder="Ej. Juan Pérez" value={cliente.nombre} onChange={e => setCliente({...cliente, nombre: e.target.value})} />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Localidad</label>
                  <input type="text" className="form-input" placeholder="Ej. Soto del Real" value={cliente.localidad} onChange={e => setCliente({...cliente, localidad: e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Fecha</label>
                  <input type="text" className="form-input" value={cliente.fecha} onChange={e => setCliente({...cliente, fecha: e.target.value})} />
                </div>
              </div>
            </div>

            <div className="section-box">
              <div className="section-title">Partidas y Conceptos</div>
              {partidas.map((partida, index) => (
                <div key={index} className="partida-item">
                  <textarea 
                    className="partida-desc" rows={3} placeholder="Descripción del trabajo..." 
                    value={partida.descripcion} onChange={e => actualizarPartida(index, 'descripcion', e.target.value)} 
                  />
                  <div>
                    <input 
                      type="number" className="partida-price" placeholder="0" 
                      value={partida.precio || ''} onChange={e => actualizarPartida(index, 'precio', parseFloat(e.target.value.toString()) || 0)} 
                    />
                  </div>
                  <div className="btn-delete" onClick={() => eliminarPartida(index)}>×</div>
                </div>
              ))}
              <button className="btn-add" onClick={agregarPartida}>+ Añadir Concepto</button>
            </div>

            <div className="section-box">
              <div className="section-title">Condiciones y Notas</div>
              <textarea 
                className="form-input" rows={8} style={{resize: 'vertical'}}
                value={notas} onChange={e => setNotas(e.target.value)} 
              />
            </div>
          </div>
          
          <div className="print-btn-container">
            <button className="btn-print" onClick={handlePrint}>🖨️ Generar PDF</button>
            {navegadorInterno && (
              <p style={{fontSize: '13px', color: '#b45309', background: '#fffbeb', border: '1px solid #fcd34d', borderRadius: '8px', padding: '8px 10px', margin: '8px 0 0'}}>
                ⚠️ Estás en el navegador de una app (WhatsApp, Facebook...). Ábrelo en Chrome o Safari para poder guardar el PDF.
              </p>
            )}
            <p style={{fontSize: '12px', color: '#64748b', textAlign: 'center', margin: '8px 0 0'}}>En el móvil: en la ventana que se abre, elige «Guardar como PDF» (Android) o el botón de compartir → «Guardar en Archivos» (iPhone).</p>
            <p style={{fontSize: '11px', color: '#94a3b8', textAlign: 'center', margin: '8px 0 0'}}>Se guarda una copia de cada documento importado y generado.</p>
          </div>
        </div>

        {/* PANEL DERECHO (PREVIEW) */}
        <div className="preview-panel">
          <div className="a4-page">
            <div className="doc-header">
              <div>
                <h1 className="doc-title">{renderLogo(emisor.nombre)}</h1>
                <p className="doc-subtitle">{emisor.subtitulo}</p>
                <div className="doc-info">
                  {emisor.nif && <p><strong>NIF/CIF:</strong> {emisor.nif}</p>}
                  <p><strong>Tel:</strong> {emisor.telefono}</p>
                  {emisor.web && <p style={{color:'#2563eb'}}>{emisor.web}</p>}
                </div>
              </div>
              <div style={{textAlign:'right'}}>
                <h2 style={{fontSize:'32px', fontWeight:300, color:'#cbd5e1', textTransform:'uppercase', letterSpacing:'2px', margin:'0 0 16px 0'}}>Presupuesto</h2>
                <div className="client-box">
                  <p className="client-box-title">Datos del Cliente</p>
                  <p className="client-name">{cliente.nombre || 'Nombre del Cliente'}</p>
                  <p className="client-loc">{cliente.localidad || 'Localidad'}</p>
                  <div className="client-date">
                    <span style={{color:'#64748b'}}>Fecha:</span>
                    <span style={{fontWeight:'bold', color:'#1e293b'}}>{cliente.fecha}</span>
                  </div>
                </div>
              </div>
            </div>

            <table className="items-table">
              <thead>
                <tr>
                  <th style={{width:'80%'}}>Concepto</th>
                  <th style={{width:'20%', textAlign:'right'}}>Importe</th>
                </tr>
              </thead>
              <tbody>
                {partidas.map((partida, index) => (
                  <tr key={index}>
                    <td>{partida.descripcion || <span style={{color:'#cbd5e1', fontStyle:'italic'}}>Nueva partida...</span>}</td>
                    <td style={{textAlign:'right', fontWeight:600}}>{partida.precio ? partida.precio.toFixed(2) : '0.00'} €</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="totals-box">
              <div className="total-row"><span>Base Imponible</span><span>{subtotal.toFixed(2)} €</span></div>
              <div className="total-row"><span>IVA (21%)</span><span>{iva.toFixed(2)} €</span></div>
              <div className="total-final"><span style={{textTransform:'uppercase'}}>Total</span><span>{total.toFixed(2)} €</span></div>
            </div>

            <div className="doc-notes">{notas}</div>
            
            <div style={{position:'absolute', bottom:'15mm', left:'15mm', right:'15mm', textAlign:'center', fontSize:'10px', color:'#94a3b8', borderTop:'1px solid #e2e8f0', paddingTop:'16px'}}>
              Documento generado por {emisor.nombre}. Aceptación del presupuesto sujeta a las condiciones especificadas.
            </div>
          </div>
        </div>
      </div>

      {/* VISTA PARA IMPRESIÓN REAL */}
      <div className="print-area" style={{display: 'none'}}>
          <div className="a4-page" style={{boxShadow:'none', margin:0, padding:0, width:'100%', minHeight:'auto'}}>
            <div className="doc-header">
              <div>
                <h1 className="doc-title">{renderLogo(emisor.nombre)}</h1>
                <p className="doc-subtitle">{emisor.subtitulo}</p>
                <div className="doc-info">
                  {emisor.nif && <p><strong>NIF/CIF:</strong> {emisor.nif}</p>}
                  <p><strong>Tel:</strong> {emisor.telefono}</p>
                  {emisor.web && <p style={{color:'#2563eb'}}>{emisor.web}</p>}
                </div>
              </div>
              <div style={{textAlign:'right'}}>
                <h2 style={{fontSize:'32px', fontWeight:300, color:'#cbd5e1', textTransform:'uppercase', letterSpacing:'2px', margin:'0 0 16px 0'}}>Presupuesto</h2>
                <div className="client-box">
                  <p className="client-box-title">Datos del Cliente</p>
                  <p className="client-name">{cliente.nombre || 'Nombre del Cliente'}</p>
                  <p className="client-loc">{cliente.localidad || 'Localidad'}</p>
                  <div className="client-date">
                    <span style={{color:'#64748b'}}>Fecha:</span>
                    <span style={{fontWeight:'bold', color:'#1e293b'}}>{cliente.fecha}</span>
                  </div>
                </div>
              </div>
            </div>

            <table className="items-table">
              <thead>
                <tr>
                  <th style={{width:'80%'}}>Concepto</th>
                  <th style={{width:'20%', textAlign:'right'}}>Importe</th>
                </tr>
              </thead>
              <tbody>
                {partidas.map((partida, index) => (
                  <tr key={index}>
                    <td>{partida.descripcion}</td>
                    <td style={{textAlign:'right', fontWeight:600}}>{partida.precio ? partida.precio.toFixed(2) : '0.00'} €</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="totals-box">
              <div className="total-row"><span>Base Imponible</span><span>{subtotal.toFixed(2)} €</span></div>
              <div className="total-row"><span>IVA (21%)</span><span>{iva.toFixed(2)} €</span></div>
              <div className="total-final"><span style={{textTransform:'uppercase'}}>Total</span><span>{total.toFixed(2)} €</span></div>
            </div>

            <div className="doc-notes">{notas}</div>
            
            <div style={{position:'absolute', bottom:'0', left:'0', right:'0', textAlign:'center', fontSize:'10px', color:'#94a3b8', borderTop:'1px solid #e2e8f0', paddingTop:'16px'}}>
              Documento generado por {emisor.nombre}.
            </div>
          </div>
      </div>
    </>
  );
}
