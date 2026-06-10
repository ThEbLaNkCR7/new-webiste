// components/CustomArrayItem.js
import React from 'react'
import { TrashIcon } from '@sanity/icons'

export default function CustomArrayItem({ children, onRemove }) {
  return (
    <div
      style={{
        position: 'relative',
        padding: '8px',
        border: '1px solid #ccc',
        borderRadius: '6px',
        marginBottom: '6px',
        transition: 'box-shadow 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.querySelector('.delete-btn')?.classList.add('visible')
      }}
      onMouseLeave={(e) => {
        e.currentTarget.querySelector('.delete-btn')?.classList.remove('visible')
      }}
    >
      {children}

      <button
        onClick={onRemove}
        className="delete-btn"
        style={{
          position: 'absolute',
          top: '6px',
          right: '6px',
          background: 'transparent',
          border: 'none',
          color: 'red',
          cursor: 'pointer',
          opacity: 0,
          transition: 'opacity 0.2s',
        }}
      >
        <TrashIcon />
      </button>

      <style>{`
        .delete-btn.visible {
          opacity: 1 !important;
        }
      `}</style>
    </div>
  )
}
