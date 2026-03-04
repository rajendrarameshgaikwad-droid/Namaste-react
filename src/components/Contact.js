const Contact = () => {
    return (
        <div className="items-center">
            <h1 className="px-2 py-2 font-bold">Contact us Page</h1>
            <input type="text" placeholder="name" className="px-1 py-1 border border-red-100 mx-2 my-1" />
            <input type="text" placeholder="message" className="px-1 py-1 border border-red-100 mx-2 my-1" />
            <button className="px-1 py-1 mx-2 my-1 bg-red-400 text-white font-bold">Submit</button>
        </div>
    )

}

export default Contact;