import { Key } from "lucide-react"

const images = [
  {id: 1,src: "https://cdn.pixabay.com/photo/2022/08/31/06/55/seaside-promenade-7422541_1280.jpg", cost: "$29",author:"",description:"", duration:"" },
  {id: 2, src: "https://media.istockphoto.com/id/860381110/photo/empty-concrete-floor-with-cityscape-of-modern-city.jpg?s=2048x2048&w=is&k=20&c=2Jsk26NHzcnKpaZ017v9zXisAsJi-gntmOhHU2kcoTw=", cost: "",author:"",description:"", duration:"" },
  {id: 3, src:"https://media.istockphoto.com/id/1359199132/photo/a-wide-section-of-the-embankment-in-the-city-of-novorossiysk.jpg?s=2048x2048&w=is&k=20&c=7UC38QLP_lzQK8JuN_np7cJRrnbEaXEHWvrobwehMDw=", cost: "",author:"",description:"", duration:"" },
  {id:4, src:"https://media.istockphoto.com/id/1284337559/photo/gray-block-paved-quay-along-the-sea-of-a-harbour-surrounded-by-the-mountains-under-the-blue.jpg?s=2048x2048&w=is&k=20&c=KlaKg1tRm_CMHyrDxmTGfXnKFpLZO_Z_bJwiFsNiqcQ=", cost: "",author:"",description:"", duration:"" },
  {id: 5, src:"https://media.istockphoto.com/id/820324338/photo/pier-ohrid-lake-landscape-macedonia.jpg?s=2048x2048&w=is&k=20&c=0yipCR7OI5pqciyhQM3E41KcIO5MDgPtzEEXWPpJfiM=", cost: "",author:"",description:"", duration:"" },
  {id:6, src:"https://media.istockphoto.com/id/1334475282/photo/stone-pier-in-front-of-lazise-village-lake-garda-veneto-italy.jpg?s=2048x2048&w=is&k=20&c=mR7QwSBpFm9DrPOTRCj8zzyH0RbgGnoIalb7UW9GInM=", cost: "",author:"",description:"", duration:"" },
  {id:7, src:"https://media.istockphoto.com/id/964091470/photo/mountains-and-rocks.jpg?s=2048x2048&w=is&k=20&c=R3RfcpI6U0aezsCtfFdag4BTvBjYXRtSDCya9gP9Gjo="},
  {id:8, src:"https://media.istockphoto.com/id/2222152985/photo/the-crystal-clear-blue-water-of-the-adriatic-sea-a-hidden-entrance-to-a-small-beach-that-is-a.jpg?s=2048x2048&w=is&k=20&c=zrzkE65v7NYLWCek1BIxeMrITZL0lmfkcCGNe1Syulw=", cost: "",author:"",description:"", duration:"" },
  {id:9, src:"https://media.istockphoto.com/id/500831713/photo/port-of-canonge-majorca.jpg?s=2048x2048&w=is&k=20&c=fiAum__Tk2aPiZvvf9EQHGHxx285GAOA2-1jGCp6dmY=", cost: "",author:"",description:"", duration:"" }
]


function Images() {
  return (
    <div className="w-[80%] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 py-8">
      {images.map((image) => (
        <div
          key={image.id}
          className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300"
        >
          <img
            src={image.src}
            alt={image.description || "Gallery image"}
            className="w-full h-64 object-cover"
          />
          <div className="p-4">
            <h3 className="text-lg font-semibold">{image.author || "Unknown Author"}</h3>
            <p className="text-gray-600 text-sm mt-1">{image.description || "No description provided."}</p>
            <div className="flex justify-between items-center mt-3 text-sm text-gray-700">
              <span className="font-semibold text-blue-600">{image.cost || "Free"}</span>
              <span>{image.duration || "N/A"}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Images;