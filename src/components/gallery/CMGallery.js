import React from "react"
import styled from "styled-components"
import CMGalleryElement from "./CMGalleryElement"
import { Masonry } from "masonic"
import EmptyMessageBlock from "/src/components/layout/messageblock/EmptyMessageBlock"
import useIsClient from "/src/components/hooks/useIsClient"

const CMGallery = (props) => {
    const { isClient } = useIsClient();
    const { list = [], orderType = "desc" } = props;
    if(list.length === 0)
        return (
            <EmptyMessageBlock />
        )
    
    const sortedList = list.toSorted((a, b) => {
        const dir = orderType === 'asc' ? 1 : -1;
        return (a.order - b.order) * dir;
    });
    
    return (
        <CMGalleryContainer>
            {isClient && (
                <Masonry 
                    items={sortedList}
                    columnGutter={8}
                    columnWidth={250}
                    overscanBy={5}
                    maxColumnCount={3}
                    render={PictureElement}
                />
            )}
        </CMGalleryContainer>
    )
}

export default CMGallery

const PictureElement = ( {data, index} ) => {
     return (   
        <CMGalleryElement
            imageInfo={data}
        />
     )
}

const CMGalleryContainer = styled.div`
    display:flex;
`
