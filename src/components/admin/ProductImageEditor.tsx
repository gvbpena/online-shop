import { useState } from 'react'
import {
  ActionIcon,
  Badge,
  Button,
  Text,
  TextInput,
} from '@mantine/core'
import {
  IconPhoto,
  IconPlus,
  IconStar,
  IconTrash,
} from '@tabler/icons-react'
import { SafeImage } from '../ui/SafeImage'

interface ProductImageEditorProps {
  imageUrls: string[]
  onChange: (urls: string[]) => void
}

export function ProductImageEditor({
  imageUrls,
  onChange,
}: ProductImageEditorProps) {
  const [newUrl, setNewUrl] = useState('')
  const [addError, setAddError] = useState<string | null>(null)

  const addImage = () => {
    const url = newUrl.trim()
    setAddError(null)
    if (!url) {
      setAddError('Enter an image URL')
      return
    }
    if (imageUrls.includes(url)) {
      setAddError('This image is already in the gallery')
      return
    }
    onChange([...imageUrls, url])
    setNewUrl('')
  }

  const removeImage = (index: number) => {
    onChange(imageUrls.filter((_, i) => i !== index))
  }

  const setAsCover = (index: number) => {
    if (index === 0) return
    const next = [...imageUrls]
    const [selected] = next.splice(index, 1)
    next.unshift(selected)
    onChange(next)
  }

  return (
    <div className="admin-image-editor">
      <div className="admin-image-editor__header">
        <div>
          <Text size="sm" fw={600} className="font-display">
            Product images
          </Text>
          <Text size="xs" className="text-muted">
            Cover is shown in the shop. Drag order by setting cover.
          </Text>
        </div>
        {imageUrls.length > 0 && (
          <Badge variant="light" color="gray" size="sm">
            {imageUrls.length} image{imageUrls.length !== 1 ? 's' : ''}
          </Badge>
        )}
      </div>

      {imageUrls.length === 0 ? (
        <div className="admin-image-editor-empty vercel-panel-elevated">
          <div className="admin-image-editor-empty__icon">
            <IconPhoto size={24} stroke={1.25} />
          </div>
          <Text size="sm" fw={500}>
            No images yet
          </Text>
          <Text size="xs" className="text-muted">
            Add a URL below to get started.
          </Text>
        </div>
      ) : (
        <div
          className={`admin-image-grid ${imageUrls.length === 1 ? 'admin-image-grid--single' : ''}`}
        >
          {imageUrls.map((url, index) => (
            <div
              key={`${url}-${index}`}
              className={`admin-image-grid__item admin-image-card group ${
                index === 0 ? 'admin-image-grid__item--cover' : ''
              }`}
            >
              <div className="admin-image-card__preview">
                <SafeImage
                  src={url}
                  alt=""
                  className="admin-image-card__img"
                />

                <div className="admin-image-card__actions">
                  {index === 0 ? (
                    <Badge
                      size="sm"
                      variant="filled"
                      color="dark"
                      leftSection={<IconStar size={12} />}
                      className="admin-image-card__badge"
                    >
                      Cover
                    </Badge>
                  ) : (
                    <Button
                      type="button"
                      size="compact-xs"
                      variant="white"
                      color="dark"
                      className="admin-image-card__set-cover"
                      onClick={() => setAsCover(index)}
                    >
                      Set cover
                    </Button>
                  )}

                  <ActionIcon
                    type="button"
                    variant="filled"
                    color="red"
                    size="lg"
                    radius="md"
                    className="admin-image-card__delete"
                    aria-label="Remove image"
                    onClick={() => removeImage(index)}
                  >
                    <IconTrash size={18} stroke={1.75} />
                  </ActionIcon>
                </div>
              </div>

              <Text
                size="xs"
                lineClamp={1}
                className="admin-image-card__url"
                title={url}
              >
                {url.replace(/^https?:\/\//, '')}
              </Text>
            </div>
          ))}
        </div>
      )}

      <div className="admin-image-add">
        <Text size="xs" fw={500} className="admin-image-add__label">
          Add image URL
        </Text>
        <div className="admin-image-add__row">
          <TextInput
            placeholder="https://images.unsplash.com/photo-…"
            value={newUrl}
            onChange={(e) => {
              setNewUrl(e.currentTarget.value)
              setAddError(null)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addImage()
              }
            }}
            className="admin-image-add__input"
            radius="md"
            error={addError ?? undefined}
          />
          <Button
            type="button"
            color="dark"
            leftSection={<IconPlus size={16} />}
            onClick={addImage}
            className="admin-image-add__btn"
          >
            Add
          </Button>
        </div>
      </div>
    </div>
  )
}
