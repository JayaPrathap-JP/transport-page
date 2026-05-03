export default function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🚛 Lorry Transports</h1>

      <div style={styles.buttons}>
        <a href="/post" style={styles.button}>Post Requirement</a>
        <a href="/loads" style={styles.button}>View Loads</a>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px"
  },
  title: {
    fontSize: "32px",
    marginBottom: "40px"
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "20px"
  },
  button: {
    padding: "15px 25px",
    background: "#0070f3",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "8px"
  }
};
