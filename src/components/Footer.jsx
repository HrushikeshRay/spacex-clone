import Xlogo from "./Xlogo"

const Footer=()=>{
    const list=[
        {listname:"Careers"},
        {listname:"Updates"},
        {listname:"Privacy Policy"},
        {listname:"Suppliers"}
    ]
    return(
        <div className="footer">
            <Xlogo/>
            <ul className="footerlist">
                {
                list.map((ele)=>{
                    return <li>{ele.listname}</li>
                })
                }
            </ul>

            <p>© 2026 SpaceX</p>
        </div>
    )
}
export default Footer