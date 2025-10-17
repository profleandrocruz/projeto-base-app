const MyContainer = ({ children }) => {
    return (
        <section
            className="w-100 bg-light"
            style={{
                height: '91.5vh',
                overflowY: 'auto',
                overflowX: 'auto',
                padding: '2rem'
            }}
        >
            <div style={{ minWidth: 'fit-content' }}>
                {children}
            </div>
        </section>
    );
};

export default MyContainer;