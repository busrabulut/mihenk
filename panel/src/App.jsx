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
    <div>
      <h1>Mihenk</h1>
      <p>{claims.length} iddia</p>
      <table>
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
              <td>{claim.accounts} hesap, son 1 saatte +{claim.lastHour}</td>
              <td>{claim.bulletin ? "Yalanlandı (Bülten " + claim.bulletin + ")" : "Yeni"}</td>
            </tr>
          ))}
        </tbody>
      </table>
   
    </div>
  )
}

export default App