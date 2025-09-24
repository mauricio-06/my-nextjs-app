'use client'

import React, { FC, useEffect, useState } from "react";
import styles from "./page.module.css";
import { getCharacters } from 'rickmortyapi';
import { IResponse, Character } from "./interfaces/interfaces";
import Image from "next/image";

const Home: FC = () => {
  const [imgSelected, setImgSelected] = useState<Character | undefined>();
  const [characters, seCharacters] = useState<Character[]>([]);

  const init = async (): Promise<void> => {
    const { status, data }: IResponse = await getCharacters();

    if (status === 200) {
      seCharacters(data.results);
      setImgSelected(data.results[0]);
    } else {
      const URL = process.env.NEXT_PUBLIC_API_URL + '/characters';
      const resp = await fetch(URL);
      seCharacters(resp.results);
      setImgSelected(resp.results[0]);
    }
  };

  const handleStatus = (status: string | null | undefined) => {
    switch (status) {
      case 'Alive':
        return '#608F09';
      case 'unknown':
        return '#ffb224';
      case 'Dead':
        return '#da3036';
      default:
        return '';
    }
  };

  useEffect(() => {
    init();
  }, []);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <img src='/images/logo.svg' className={styles.logo}/>
        <div className={styles.row} style={{ height: '80%' }}>
          <div className={styles.column}>
            <div>
              <Image 
                src='/images/status.svg' 
                alt="" 
                width={20} 
                height={20}
                style={{ width: 110, height: 28, position: 'absolute', marginTop: 50, marginLeft: 20 }}
              />
              <div className={styles.status} style={{ background: handleStatus(imgSelected && imgSelected.status ? imgSelected.status : '') }}></div>
              <span className={styles.textStatus}>{imgSelected && imgSelected.status ? imgSelected.status : ''}</span>
            </div>
            <div className={styles.one}>
              {imgSelected && <img src={imgSelected.image} className={styles.mainImg} />}
              <div className={styles.info}>
                <p className={styles.infoName}>{imgSelected ? imgSelected.name : ''}</p>
                <p className={styles.infoText}>{imgSelected ? imgSelected.species : ''}</p>
                <p className={styles.infoText}>{imgSelected ? imgSelected.gender : ''}</p>
                <div className={styles.gridContainerInfo}>
                    <div>
                      <p className={styles.infoTextTitle}>Origin</p>
                      <p className={`${styles.infoText} ${styles.ml30}`}>{imgSelected ? imgSelected.origin.name : ''}</p>
                    </div>
                    <div>
                      <p className={styles.infoTextTitle}>Location</p>
                      <p className={`${styles.infoText} ${styles.ml30}`}>{imgSelected ? imgSelected.location.name : ''}</p>
                    </div>
                    <div>
                      <p className={styles.infoTextTitle}>Gender</p>
                      <p className={`${styles.infoText} ${styles.ml30}`}>{imgSelected ? imgSelected.gender : ''}</p>
                    </div>
                    <div>
                      <p className={styles.infoTextTitle}>Episodes</p>
                      <p className={`${styles.infoText} ${styles.ml30}`}>{imgSelected ? imgSelected.episode.length : ''}</p>
                    </div>
                  </div>
              </div>
            </div>
          </div>
          <div className={styles.column} style={{ height: '28em', overflowX: 'hidden', overflowY: 'scroll', width: '100%', marginLeft: -8 }}>
            <div className={`${styles.row} ${styles.episodes}`} style={{ margin: 'auto' }}>
              { characters?.length > 0 &&
                    characters.map((item, index) => {
                      return (
                        <div 
                          className={`${styles.column} ${styles.cardCharacter}`} 
                          key={index.toString()}
                          style={{ border: `2px solid ${imgSelected && (imgSelected.id === item.id) ? '#76DD00' : 'rgb(34 33 33)'}` }}
                          onClick={() => setImgSelected(item)}
                        >
                          <p className={styles.textName}>{item.name}</p>
                          <img src={item.image}width={145} />
                          <p className={styles.containerLike}>
                            <Image src='/images/like.svg' alt="" width={20} height={20} /> Like
                          </p>
                        </div>
                      );
                    })
                }
            </div>
          </div>
        </div>
      </main>
      <footer className={styles.footer} />
    </div>
  );
}

export default Home;