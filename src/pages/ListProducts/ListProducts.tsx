import { Button, Col, Container, Form, Image, Row } from "react-bootstrap";
import styles from './ListProducts.module.css';
import ItemCard from "../../components/ItemCard/ItemCard";
import { Link, useLoaderData } from "react-router-dom";
import type { ItemCardInterface } from "../../interfaces";
import Pagination from "../../components/Pagination/Pagination";
import { useEffect, useState, type ChangeEvent } from "react";

const ListProducts = () => {
  const items: Array<ItemCardInterface> = useLoaderData();

  const [searchWord, setSearchWord] = useState("");

  const [filteredItems, setFilteredItems] = useState(items);

  const [itemsPerPage, setItemsPerPage] = useState(8);

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const res = items.filter(item =>
      item.name.toLowerCase().includes(searchWord.toLowerCase())
    );
    setFilteredItems(res);
    setCurrentPage(1);
  }, [searchWord, items]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

  const start = (currentPage - 1) * itemsPerPage;
  const paginatedItems = filteredItems.slice(start, start + itemsPerPage);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 992) {
        setItemsPerPage(4);
      } else if (window.innerWidth >= 1920) {
        setItemsPerPage(12);
      } else {
        setItemsPerPage(8);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className={styles.listProducts}>

      <Form className={`d-md-flex justify-content-center ${styles.form}`}>
        <Container className={`d-flex justify-content-center align-items-center border boder-1 w-75 ${styles.inputContainer}`}>
          <Form.Control
            type="text"
            id="inputSearch"
            placeholder="Search product by name"
            className={`${styles.input} border-0 shadow-none`}
            value={searchWord}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              setSearchWord(event.target.value)
            }
          />
          <Image src="/assets/imgs/searchIcon.png" />
        </Container>
      </Form>

      <Container className={"d-flex justify-content-end p-0"}>
        <Link to={'/dashboard/add-item'}>
          <Button className={styles.button}>ADD NEW PRODUCT</Button>
        </Link>
      </Container>

      <Container className="p-0 pt-4">
        <Row className="g-3 align-items-stretch justify-content-md-end">
          {paginatedItems.map(item => (
            <Col
              className="d-md-flex justify-content-md-end"
              key={item.id}
              lg={4}
              xl={3}
              md={5}
            >
              <ItemCard
                id={item.id}
                image_url={item.image_url}
                name={item.name}
                defaultImage="/assets/imgs/deafultImageItem.png"
              />
            </Col>
          ))}
        </Row>
      </Container>

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

export default ListProducts;
