export default function Home() {
  return (
    <div style={{display:'flex',height:'100vh',background:'#0B0F1A',color:'#fff'}}>

      {/* Sidebar */}
      <div style={{width:'250px',background:'#0E1424',padding:'20px'}}>
        <h2 style={{color:'#22d3ee'}}>ANYTHING</h2>
        <p>Dashboard</p>
        <p>AI Agents</p>
        <p>Analytics</p>
        <p>Settings</p>
      </div>

      {/* Main */}
      <div style={{flex:1,padding:'20px'}}>
        <h1>Dashboard</h1>

        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'10px'}}>
          <Card title="Executions" value="12,450" />
          <Card title="Agents" value="32" />
          <Card title="Revenue" value="$2,340" />
          <Card title="API Calls" value="89K" />
        </div>

      </div>
    </div>
  )
}

function Card({title,value}) {
  return (
    <div style={{background:'#111827',padding:'15px',borderRadius:'10px'}}>
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  )
}
