const claims = [
  { id: 1, text: "10 TL değerinde madeni para var", accounts: 12, lastHour: 1, bulletin: 198 },
  { id: 2, text: "ASELSAN, ABD menşeli bir şirkete satılacak.", accounts: 42, lastHour: 18, bulletin: 210 },
  { id: 3, text: "Yarıyıl tatili bir hafta uzatılacak.", accounts: 16, lastHour: 9, bulletin: null },
  { id: 4, text: "Karadeniz'de Türkiye'ye ait bir ticari gemi az önce vuruldu.", accounts: 31, lastHour: 22, bulletin: 192 },
  { id: 5, text: "Orta Vadeli Program'da haftada 4 gün mesai uygulamasına geçilecek.", accounts: 19, lastHour: 3, bulletin: 186 },
  { id: 6, text: "MHRS randevusuna gidilmediği veya randevu iptal edildiği için para cezası uygulanıyor.", accounts: 27, lastHour: 6, bulletin: 192 },
]

function App() {

  const sortedClaims = claims.toSorted((a, b) => b.accounts - a.accounts)
  
  return (
    <div className="page">
      <img src="/mihenk-logo.svg" alt="Mihenk" className="brand"></img>
      <h1>Yayılan İddialar</h1>
      <p className="muted">
        Son 24 saatte en az 10 farklı hesabın paylaştığı {claims.length} iddia. En çok yayılanlar en üstte.</p>
      <table className="claims">
        <thead>
          <tr>
            <th>İddia</th>
            <th>Ne kadar yayılıyor</th>
            <th>Daha önce yalanlandı mı</th>
          </tr>
        </thead>
        <tbody>
          {sortedClaims.map((claim) => (
            <tr key={claim.id}>
              <td>{claim.text}</td>
              <td>
                <strong>{claim.accounts} hesap</strong>
                <div className="muted"> son 1 saatte +{claim.lastHour}</div>
                </td>
              <td>
                {claim.bulletin ? (
                  <span className="badge debunked">Yalanlandı (Bülten {claim.bulletin}) </span> 
                ) : ( 
                  <span className="badge new">Yeni</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
   
    </div>
  )
}

export default App