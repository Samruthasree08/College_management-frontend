import AWSCard from "./AWSCard";
import "./AWSsection.css"

export default function AWSsection() {
    let data = [{id:1,head:"head1",para:"para1"},
        {id:2,head:"head2",para:"para2"},
        {id:3,head:"head3",para:"para3"},
        {id:4,head:"head4",para:"para4"},
        {id:5,head:"head5",para:"para5"},
        {id:6,head:"head6",para:"para6"},
        {id:7,head:"head7",para:"para7"},
        {id:8,head:"head8",para:"para8"},
        {id:9,head:"head9",para:"para9"}]
    return (
        <div className="container">
           {
            data.map((item)=>{
                return (
                    <div key={item.id}>
                        <AWSCard head={item.head} para={item.para}/>
                    </div>
                )
            })
    }
        </div>
    );
}