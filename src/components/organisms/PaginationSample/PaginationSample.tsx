import { useEffect, useState } from 'react'
import ReactPaginate from 'react-paginate';
import styles from './style.module.css'

type Album = {
    albumId: number;
    id: number;
    thumbnailUrl: string;
    title: string;
    url: string;
}

const MOCK_ALBUMS = Array.from({ length: 50 }, (_, i) => {
  const id = i + 1;
  const color = ['3d4070', '40703d', '703d40', '407070', '704070'][i % 5];
  return {
    albumId: 1,
    id,
    title: `Sample Album Title ${id}`,
    url: `https://placehold.jp/${color}/ffffff/600x600.png?text=Album+${id}`,
    thumbnailUrl: `https://placehold.jp/${color}/ffffff/150x150.png?text=Thumb+${id}`,
  };
});



// const MOCK_ALBUMS: Album[] = [
//   {
//     albumId: 1,
//     id: 1,
//     title: 'Mock Album 1',
//     url: 'https://via.placeholder.com/600/92c952',
//     thumbnailUrl: 'https://via.placeholder.com/150/92c952',
//   },
//   {
//     albumId: 1,
//     id: 2,
//     title: 'Mock Album 2',
//     url: 'https://via.placeholder.com/600/771796',
//     thumbnailUrl: 'https://via.placeholder.com/150/771796',
//   },
// ];

const PaginationSample = ({ useMock = false }: { useMock?: boolean }) => {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
   const [filterText, setFilterText] = useState('');
  const itemsPerPage = 6;

  useEffect(() => {
    if (useMock) {
      setAlbums(MOCK_ALBUMS);
      return;
    }

    const getAlbums = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/albums/1/photos');
        const album = await res.json();
        if (Array.isArray(album)) {
          setAlbums(album);
        } else {
          console.error('API response is not an array:', album);
          setAlbums([]);
        }
      } catch (err) {
        console.error('Fetch error:', err);
        setAlbums([]);
      }
    };
    getAlbums();
  }, [useMock]);

  const filteredAlbums = albums.filter((album) =>
    album.title.toLowerCase().includes(filterText.toLowerCase())
  );

  // 現在のページのデータを計算
  const offset = currentPage * itemsPerPage;
//   const currentItems = albums.slice(offset, offset + itemsPerPage);
//   const pageCount = Math.ceil(albums.length / itemsPerPage);
  const currentItems = filteredAlbums.slice(offset, offset + itemsPerPage);
  const pageCount = Math.ceil(filteredAlbums.length / itemsPerPage);

  const handlePageChange = (selectedItem: { selected: number }) => {
    setCurrentPage(selectedItem.selected);
  };
  const startItem = albums.length === 0 ? 0 : offset + 1;
  const endItem = Math.min(offset + itemsPerPage, albums.length);

   const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilterText(e.target.value);
    setCurrentPage(0); // フィルタリング時は1ページ目に戻す
  };


  return (
  <div className={styles.container}>
    <div className={styles.title}>PaginationSample</div>

    {/* 🔍 フィルタ入力 */}
      <input
        type="text"
        placeholder="タイトルで検索..."
        value={filterText}
        onChange={handleFilterChange}
        className={styles.filterInput}
      />
    <div className={styles.albumGrid}>
      {currentItems.map((album) => (
        <div key={album.id} className={styles.albumCard}>
          <img src={album.thumbnailUrl} alt={album.title} className={styles.albumImage} />
          <div className={styles.albumTitle}>{album.title}</div>
        </div>
      ))}
    </div>

    <div className={styles.paginationWrapper}>
    <ReactPaginate
        previousLabel={'← 前へ'}
        nextLabel={'次へ →'}
        breakLabel={'...'}
        pageCount={pageCount}
        marginPagesDisplayed={2}
        pageRangeDisplayed={3}
        onPageChange={handlePageChange}
        containerClassName={styles.pagination}
        pageClassName={styles.pageItem}
        pageLinkClassName={styles.pageLink}
        previousClassName={styles.pageItem}
        nextClassName={styles.pageItem}
        previousLinkClassName={styles.pageLink}
        nextLinkClassName={styles.pageLink}
        breakClassName={styles.pageItem}
        breakLinkClassName={styles.pageLink}
        activeClassName={styles.active}
      />        
    </div>
      <div className={styles.infoText}>
          表示中：{startItem}〜{endItem}件　全件数：{albums.length}件
        </div>
  </div>
);
};

export default PaginationSample;

// const PaginationSample = () => {
//     const [albums, setAlbums] = useState<Album[]>([]);

//     useEffect (() => {
//         const getAlbums = async () => {
//             await fetch("https://jsonplaceholder.typicode.com/albums/1/photos")
//             .then((res) => res.json())
//             // .then((album) => console.log(album));
//             .then((album) => setAlbums(album));
//         };
//         getAlbums();
//     },[]);
//   return (
//     <>
//     <div>PaginationSample</div>
//     {albums.map((album) => (
//         <div key={album.id}>
//             <div>{album.title}</div>
//             <div>
//             <img src={album.url} alt="" />
//             </div>
//         </div>
//     ))}
//     </>
//   );
// };

// export default PaginationSample