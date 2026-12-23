import { useEffect, useRef, useState } from 'react'
import { Html5Qrcode } from 'html5-qrcode'
import { Camera, CameraOff } from 'lucide-react'

export default function QRScanner() {
  const scannerRef = useRef(null)
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState('')
  const [error, setError] = useState('')

  useEffect(() => () => {
    const scanner = scannerRef.current
    if (scanner?.isScanning) scanner.stop().catch(() => {})
  }, [])

  async function startScan() {
    setError('')
    setResult('')
    try {
      if (!scannerRef.current) scannerRef.current = new Html5Qrcode('qr-reader')
      await scannerRef.current.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 240, height: 240 } },
        (decodedText) => {
          setResult(decodedText)
          scannerRef.current?.stop().then(() => setRunning(false)).catch(() => {})
        },
        () => {},
      )
      setRunning(true)
    } catch (err) {
      setError(err?.message || 'ไม่สามารถเปิดกล้องได้ กรุณาตรวจสอบสิทธิ์กล้องและ HTTPS')
      setRunning(false)
    }
  }

  async function stopScan() {
    try {
      if (scannerRef.current?.isScanning) await scannerRef.current.stop()
    } finally {
      setRunning(false)
    }
  }

  return (
    <section className="panel scanner-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">DEVICE CAPABILITY</p>
          <h2>ทดสอบ QR Scanner</h2>
        </div>
        <span className="soft-icon"><Camera size={20} /></span>
      </div>
      <p className="muted">ทดสอบการเปิดกล้องหลังผ่าน Browser บนอุปกรณ์ที่รองรับ</p>
      <div id="qr-reader" className="qr-reader" />
      <div className="actions">
        {!running
          ? <button className="primary-button" onClick={startScan}><Camera size={17} /> เปิดกล้อง</button>
          : <button className="secondary-button" onClick={stopScan}><CameraOff size={17} /> ปิดกล้อง</button>}
      </div>
      {result && <div className="result-box"><strong>ผลการสแกน</strong><code>{result}</code></div>}
      {error && <p className="error-text">{error}</p>}
      <p className="hint">หมายเหตุ: ต้องเปิดผ่าน HTTPS หรือ localhost และผู้ใช้ต้องอนุญาตการใช้กล้อง</p>
    </section>
  )
}