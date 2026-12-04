import { useNavigate } from 'react-router-dom'
import { useAppData } from '../../lib/dataStore'
import { PageHeader, Button, StatusPill, LedgerTable, Row, Cell } from '../../components/ui'

export default function Forms() {
  const navigate = useNavigate()
  const { forms, submissions, deleteForm } = useAppData()

  async function handleDelete(formId: string) {
    const form = forms.find(f => f.id === formId)
    if (!form) return
    const submissionCount = submissions.filter(s => s.formId === formId).length
    const message = submissionCount
      ? `Delete “${form.name}” and its ${submissionCount} submission${submissionCount === 1 ? '' : 's'}? This cannot be undone.`
      : `Delete “${form.name}”? This cannot be undone.`
    if (!confirm(message)) return
    try {
      await deleteForm(formId)
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Could not delete the form.')
    }
  }

  return (
    <div>
      <PageHeader
        title="Forms"
        subtitle="Document-oriented procurement form templates."
        actions={<Button onClick={() => navigate('/admin/forms/new')}>Create form</Button>}
      />
      <div className="p-8">
        <div className="border border-line rounded-sm2 bg-white px-5">
          <LedgerTable columns={['Form', 'Category', 'Version', 'Updated', 'Status', '']}>
            {forms.map(f => (
              <Row key={f.id} onClick={() => navigate(`/admin/forms/${f.id}`)}>
                <Cell className="font-medium">
                  {f.name}
                  <div className="text-[12px] text-ink/45 font-normal mt-0.5 max-w-md">{f.description}</div>
                </Cell>
                <Cell className="text-ink/60">{f.category}</Cell>
                <Cell className="text-ink/60">v{f.currentVersion}</Cell>
                <Cell className="text-ink/60">{f.updatedAt}</Cell>
                <Cell>
                  <StatusPill status={f.published ? 'published' : 'unpublished'} />
                </Cell>
                <Cell className="text-right whitespace-nowrap">
                  <Button variant="ghost" onClick={event => { event.stopPropagation(); navigate(`/admin/forms/${f.id}`) }}>
                    Open
                  </Button>
                  <Button variant="danger" onClick={event => { event.stopPropagation(); void handleDelete(f.id) }}>
                    Delete
                  </Button>
                </Cell>
              </Row>
            ))}
          </LedgerTable>
        </div>
      </div>
    </div>
  )
}
